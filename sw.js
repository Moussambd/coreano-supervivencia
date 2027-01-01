/* Coreano de supervivencia: copia sin conexión.
   Primera visita con internet = todo guardado en el móvil.
   Después se reabre en modo avión. Con internet, la página se
   actualiza sola (red primero) y el resto se refresca detrás.
   El traductor, la conversación, la sala entre dos móviles y la
   cámara llaman a servicios gratuitos por internet (MyMemory, un
   broker MQTT público y el OCR de Tesseract): esas llamadas nunca
   se guardan en la copia. */
const CACHE = "coreano-2027-01-01-1942-v16";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    // Red primero para ver siempre la última versión; sin red, la copia.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          return res;
        })
        .catch(() =>
          caches
            .match("./index.html")
            .then((hit) => hit || caches.match("./")),
        ),
    );
    return;
  }

  // Resto (iconos, manifiesto): copia inmediata y refresco detrás.
  event.respondWith(
    caches.match(req).then((hit) => {
      const refresh = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || refresh;
    }),
  );
});

// Timbre con pantalla apagada (Web Push vía ntfy.sh): el otro
// móvil publica solo un aviso genérico («mensaje nuevo», sin
// texto) y Android despierta este service worker aunque la app
// esté cerrada. Si ya estás mirando la app, la notificación va
// en silencio porque en la página suena el pitido; si no,
// Android pone su sonido de notificación y vibra. Sin canción
// en ningún aviso.
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = {};
  }
  const message =
    data && typeof data === "object" && data.message && typeof data.message === "object"
      ? data.message
      : {};
  const expiring = data && data.event === "subscription_expiring";
  const title = expiring
    ? "Abre Coreano para renovar los avisos"
    : String(message.title || "Mensaje nuevo en la sala");
  const body = expiring
    ? "Si no la abres, el aviso con la pantalla apagada dejará de funcionar."
    : String(
        message.message ||
          "Te ha llegado un mensaje traducido. Toca para abrir la sala.",
      );
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clients) => {
        const looking = clients.some(
          (client) => client.visibilityState === "visible",
        );
        // App abierta pero quizá desconectada de la sala: avisar a
        // la página para que reconecte y suene el pitido. Sin
        // esto, la notificación iba en silencio por estar la app
        // visible y, si el mensaje aún no había llegado por la
        // sala, no sonaba absolutamente nada.
        if (looking && !expiring) {
          for (const client of clients) {
            if (client.visibilityState === "visible") {
              client.postMessage({ type: "sala-push-received" });
            }
          }
        }
        return self.registration.showNotification(title, {
          body,
          icon: "icon-192.png",
          badge: "icon-192.png",
          tag: "coreano-sala-mensaje",
          renotify: !looking,
          silent: looking,
          vibrate: [220, 110, 220, 110, 340],
          data: { url: "./?tab=conversacion" },
        });
      }),
  );
});

// Si el navegador cambia la suscripción push, se renueva con la
// misma clave y se avisa a la página para volver a registrar el
// timbre en ntfy.sh.
self.addEventListener("pushsubscriptionchange", (event) => {
  const options =
    event.oldSubscription && event.oldSubscription.options
      ? event.oldSubscription.options
      : null;
  if (!options) return;
  event.waitUntil(
    self.registration.pushManager
      .subscribe(options)
      .then(() =>
        self.clients.matchAll({ type: "window", includeUncontrolled: true }),
      )
      .then((clients) => {
        for (const client of clients) {
          client.postMessage({ type: "sala-push-subscription-changed" });
        }
      })
      .catch(() => {}),
  );
});

// Al tocar la notificación de mensaje nuevo, abrir la app en la sala
// (o traerla al frente si ya estaba abierta).
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target =
    (event.notification.data && event.notification.data.url) ||
    "./?tab=conversacion";
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clients) => {
        for (const client of clients) {
          if ("focus" in client) {
            if ("navigate" in client) client.navigate(target).catch(() => {});
            return client.focus();
          }
        }
        return self.clients.openWindow(target);
      }),
  );
});

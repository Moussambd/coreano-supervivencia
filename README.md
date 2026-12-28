# Coreano de supervivencia — app instalable (GitHub Pages)

La app entera: 1725 tarjetas y frases en coreano para Seúl,
traductor español↔coreano, conversación de un toque y entre dos
móviles (sala con código/enlace), estudiar, pronunciar con nota,
gramática jugando (18 lecciones) y cámara.
Tras abrirla una vez con internet, se instala en Android como una
app más y funciona en modo avión.

Abajo lleva las pestañas: **Frases, Traductor, Conversación,
Especiales, Favoritos y Más** (Estudiar, Pronunciar, Gramática y
Cámara).

## Qué funciona sin conexión

Las frases, las tarjetas especiales, el buscador, las favoritas,
«En grande», el altavoz (voz coreana del propio móvil), estudiar
con tarjetas y la gramática jugando.

## Qué necesita internet

- **Conversación entre dos móviles**: en la pestaña Conversación,
  «Entre dos móviles». Uno crea la sala y comparte el enlace (o el
  código, o enseña el QR grande que sale en pantalla para
  escanearlo con la cámara); el otro lo abre en su móvil, elige
  su idioma y entra.
  Cada uno habla o escribe en su idioma y al otro le llega
  traducido. Con la app despierta, al llegar un mensaje suena un
  pitido fuerte con vibración larga (volumen multimedia), sin
  canción. Con la pantalla apagada o la app cerrada, Android
  avisa con su sonido de notificación y vibración. Para eso, cada móvil
  registra un timbre Web Push en ntfy.sh con un código secreto de
  aviso de la sala; al enviar, el otro móvil publica ahí solo un
  aviso genérico («mensaje nuevo»), nunca el texto. En la sala:
  «Probar sonido», «Probar con pantalla apagada» (programa el
  timbre a los 10 segundos para que apagues la pantalla) y
  «Activar notificación en el móvil» si aún no diste permiso.
  No se lee solo: para escucharlo se
  toca «Escuchar» en el mensaje (la lectura automática viene
  apagada y solo se activa con su interruptor en la sala).
  Necesita internet en los dos
  móviles. La sala queda guardada en cada móvil hasta tocar
  «Salir de la sala»: si la pantalla se apaga o se pierde la
  cobertura, nadie sale del chat; al despertar se reconecta solo
  y los mensajes guardados llegan entonces (en pantalla se ve
  «Recibido» cuando el otro móvil lo confirma). Mientras la sala
  está abierta, la app intenta mantener la pantalla encendida
  (interruptor en la sala; gasta más batería). Los mensajes van
  cifrados con el código (AES-GCM) por servicios públicos
  gratuitos (MQTT) que no pueden leerlos. El código es secreto:
  quien lo tenga puede entrar y leer la sala, así que no lo
  publiques ni mandes datos sensibles (para traducir, el texto
  pasa por MyMemory y, si agota su cuota, por Google). Los dos
  móviles deben tener esta versión: tras actualizar en GitHub,
  cada uno debe abrir la app una vez con internet, aceptar las
  notificaciones y tocar «Probar con pantalla apagada» para
  comprobar que suena con la pantalla apagada.
- **Traducir interfaz y borrar historial del chat**: en Traductor
  y en Conversación, el botón «Traducir interfaz · 한국어» pone la
  pantalla en coreano para la otra persona (y de vuelta en
  español; elegir «한국어» como mi idioma en la sala también la
  pone en coreano). La pestaña «Borrar historial del chat» borra,
  con conteos y confirmación, los mensajes de la sala y/o de la
  conversación solo en ese móvil (la sala sigue abierta con el
  mismo código y el otro móvil conserva su copia), y si se marca,
  también esas frases o todo el Historial del Traductor.
- **Traductor y conversación**: traducen por MyMemory, un servicio
  gratuito sin clave con cuota diaria por conexión; si se agota,
  la app traduce por Google automáticamente y la conversación
  sigue. Solo si fallan los dos lo dice claro y ofrece la frase
  del catálogo más parecida. Las traducciones ya hechas quedan
  guardadas en el móvil.
- **Cámara**: lee la foto con OCR gratuito (Tesseract) y la traduce
  con MyMemory (o Google si MyMemory agotó su cuota). Puede tardar
  unos segundos y fallar con letra
  pequeña o reflejos; si no lee, puedes escribir el texto a mano en
  la misma pestaña. En la app de Muse la cámara lee con IA y
  acierta más.
- **Micrófono** (dictar, conversación, pronunciar): depende del
  móvil; en Android suele necesitar internet.

## Cómo publicarla (una sola vez)

1. Entra en github.com con tu cuenta (moussambd@gmail.com).
2. Botón **New** (repositorio nuevo): nombre `coreano-de-supervivencia`,
   **Public**, y **Create repository**.
3. En el repositorio vacío, **uploading an existing file**: sube los
   archivos de este ZIP **descomprimidos** (index.html,
   manifest.webmanifest, sw.js y los iconos), sueltos en la raíz,
   no el ZIP ni dentro de una carpeta. **Commit changes**.
4. **Settings → Pages**: en «Build and deployment», Source
   **Deploy from a branch**, Branch **main** y carpeta **/ (root)**.
   **Save**.
5. Espera 1-2 minutos. Tu app queda en:
   `https://TU-USUARIO.github.io/coreano-de-supervivencia/`
   (TU-USUARIO es tu nombre de usuario de GitHub).

Si ya tenías publicada una copia anterior, no hace falta crear nada:
sube los archivos de este ZIP otra vez al mismo repositorio,
sustituyendo los viejos, y la app del móvil se actualiza sola la
siguiente vez que la abras con internet.

## Cómo instalarla en el móvil

1. Abre esa dirección en **Chrome** en tu Android, con internet.
2. Toca el botón **«Instalar app»** de la propia página. Si no sale la
   ventana de instalación, toca el menú ⋮ de Chrome →
   **Instalar aplicación** (o **Añadir a pantalla de inicio**) y
   confirma con **Instalar**.
3. Ábrela desde su icono: se abre a pantalla completa, como una app,
   sin barra del navegador. Espera a ver
   «Guardada en el móvil: ya funciona sin conexión».
4. Ya está: a partir de ahí abre en modo avión, sin internet.

## Para actualizarla

Descarga un ZIP nuevo desde la app de Muse y sube los archivos otra
vez al repositorio (sustituyendo los viejos). La copia del móvil se
actualiza sola la siguiente vez que la abras con internet.

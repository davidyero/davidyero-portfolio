import { type App } from "../../Screens/MyAppsScreen/MyAppsScreen.types";
import { appIcon } from "./appIcon";

// SuperEagleMail: el mismo nombre en tiendas, hub y dentro de la app (bundle com.davidyero.supereaglemail).
// Antes Coolmail (repos y dominio del backend siguen con ese nombre; el slug viejo
// redirige por `slugAliases`). Aún no está en las tiendas: sin enlaces de App Store
// ni Google Play.
// Los legales van ya porque la web y la app los enlazan desde la entrada.
//
// Lo que refleja el contrato (coolmail-web/docs/API.md y el dominio `coolmail` del
// backend 0.20.0, fase 3): no hay registro ni contraseña propia; el usuario interno se
// crea al conectar el primer correo (Google, Microsoft o Mailflare) con la dirección y
// el nombre que da el proveedor. Credenciales cifradas (AES-256-GCM), el contenido de
// los correos NO se guarda (se lee bajo demanda) y DELETE /me (confirmando con la
// dirección) borra todo en cascada. Scopes: Gmail openid/email/profile + gmail.modify +
// gmail.send; Microsoft offline_access + Mail.ReadWrite + Mail.Send + User.Read.
// SIGNUP_COUNTRY no se usa aquí: habla de «crear la cuenta»; va un texto propio.
//
// PENDIENTE de David (2026-12-06), revisar estos textos cuando se decida:
// - Edad mínima: 16 años, propuesta sin confirmar.
// - Planes de pago: NO. David decidió (2026-12-06) que es gratis.
// - Publicidad (AdMob): hoy no hay.
// - Resúmenes de espacios (fase 2): reglas locales sin IA, nada se guarda. Si algún día
//   se usa IA, recibe contenido de correos y necesita consentimiento aparte.
// - Gmail en modo de pruebas de Google hasta la verificación de la app.
// - Retención de copias de Render: sin cifra hasta comprobar el plan.
// - Sentry y Firebase (Analytics/Crashlytics): previstos, aún no integrados.
// Borrado: «Quitar todos mis correos y datos» en Ajustes → Tus correos existe en la web
// 0.6.0 (en producción) y en la app móvil 0.6.0, sobre DELETE /me confirmando con la
// dirección (#505, 2026-12-07). PostHog: plan gratis, eventos 1 año (#506).
export const supereaglemailApp: App = {
  id: "21",
  name: "SuperEagleMail",
  slug: "supereaglemail",
  description:
    "Gestor de correo multicuenta: Gmail, Outlook y Mailflare en una sola bandeja, ordenada por identidades.",
  logo: appIcon("supereaglemail"),
  termsAndConditions: {
    es: {
      lastUpdated: "6 de diciembre de 2026",
      sections: [
        {
          title: "1. Qué es SuperEagleMail",
          content:
            "<p>SuperEagleMail es un gestor de correo que reúne en una sola bandeja tus cuentas de correo (Gmail, Outlook y Mailflare) y las ordena por identidades: Bancos, Compras, Suscripciones, Trabajo, etc. SuperEagleMail <strong>no es un proveedor de correo</strong>: tus mensajes siguen viviendo en tu proveedor, y SuperEagleMail los lee y envía en tu nombre solo cuando lo usas.</p>",
        },
        {
          title: "2. Aceptación",
          content:
            "<p>Estos términos regulan el uso de SuperEagleMail en la web (supereaglemail.davidyero.dev) y en su aplicación móvil. Al conectar tu primer correo los aceptas, junto con la Política de privacidad.</p>",
        },
        {
          title: "3. Cómo entras",
          content:
            "<p>SuperEagleMail no tiene usuario ni contraseña propios: entras conectando un correo tuyo y eligiendo su servidor (Google, Outlook o Mailflare). Con ese primer correo preparamos tu espacio en SuperEagleMail. Debes tener al menos 16 años. Protege el acceso a tus correos y a tus dispositivos, porque quien entre en ellos podrá abrir SuperEagleMail. Avísanos a support@davidyero.com si detectas un uso no autorizado.</p>",
        },
        {
          title: "4. Cuentas de correo que conectas",
          content:
            "<p>Solo puedes conectar cuentas de correo que sean tuyas o que estés autorizado a usar. Al conectarlas nos autorizas a acceder a ellas en tu nombre para mostrarte los mensajes, marcarlos, archivarlos, posponerlos y enviar los correos que tú escribas. Puedes desconectar una cuenta cuando quieras desde la app: borramos al momento sus credenciales. Tu relación con cada proveedor (Mailflare, Microsoft o Google) se rige por sus propias condiciones.</p>",
        },
        {
          title: "5. Uso correcto",
          content:
            "<p>Está prohibido usar SuperEagleMail para:</p><ul><li>Enviar spam, correos masivos no solicitados, phishing o malware</li><li>Suplantar a otra persona o enviar desde direcciones que no son tuyas (solo permitimos remitentes que tu proveedor confirma como tuyos)</li><li>Acceder a cuentas de correo de terceros sin su autorización</li><li>Interferir con el servicio o intentar acceder a datos de otros usuarios</li></ul><p>Para proteger el servicio aplicamos límites de uso, por ejemplo de envíos por hora.</p>",
        },
        {
          title: "6. Tu contenido",
          content:
            "<p>Tus correos son tuyos. No guardamos su contenido en nuestros servidores: lo pedimos a tu proveedor cada vez que lo abres. Lo que sí guardamos (tus identidades, la asignación de alias y los correos pospuestos) solo se usa para que la app funcione.</p>",
        },
        {
          title: "7. Planes",
          content:
            "<p>SuperEagleMail es gratuito: no tiene planes de pago, suscripciones ni compras dentro de la app.</p>",
        },
        {
          title: "8. Disponibilidad y responsabilidad",
          content:
            "<p>SuperEagleMail está en desarrollo y se ofrece “tal cual”, sin garantía de estar siempre disponible o libre de errores. Depende además de que tu proveedor de correo responda. No nos hacemos responsables de correos no recibidos, retrasados o enviados por error, ni de daños indirectos derivados del uso de la app. Conserva siempre el acceso directo a tu proveedor de correo.</p>",
        },
        {
          title: "9. Baja y suspensión",
          content:
            "<p>Puedes dejar de usar SuperEagleMail y quitar todos tus correos y datos cuando quieras (ver la página de eliminación de datos). Podemos suspender el acceso de quien incumpla estos términos o ponga en riesgo el servicio o a otras personas.</p>",
        },
        {
          title: "10. Cambios, ley aplicable y contacto",
          content:
            "<p>Si cambiamos estos términos de forma relevante, actualizaremos esta página y su fecha, y te avisaremos en la app. Se rigen por la ley colombiana. Antes de cualquier reclamación formal, escríbenos a <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 6, 2026",
      sections: [
        {
          title: "1. What SuperEagleMail is",
          content:
            "<p>SuperEagleMail is an email manager that brings your email accounts (Gmail, Outlook and Mailflare) into a single inbox and sorts them by identities: Banks, Shopping, Subscriptions, Work and so on. SuperEagleMail <strong>is not an email provider</strong>: your messages stay with your provider, and SuperEagleMail reads and sends them on your behalf only while you use it.</p>",
        },
        {
          title: "2. Acceptance",
          content:
            "<p>These terms govern the use of SuperEagleMail on the web (supereaglemail.davidyero.dev) and in its mobile app. By connecting your first email you accept them, together with the Privacy Policy.</p>",
        },
        {
          title: "3. How you get in",
          content:
            "<p>SuperEagleMail has no username or password of its own: you get in by connecting an email address of yours and choosing its server (Google, Outlook or Mailflare). That first email sets up your space in SuperEagleMail. You must be at least 16 years old. Protect access to your email and your devices, because anyone who gets into them can open SuperEagleMail. Tell us at support@davidyero.com if you notice unauthorised use.</p>",
        },
        {
          title: "4. Email accounts you connect",
          content:
            "<p>You may only connect email accounts that are yours or that you are authorised to use. By connecting them you authorise us to access them on your behalf to show you your messages, mark, archive and snooze them, and send the emails you write. You can disconnect an account at any time from the app: we delete its credentials immediately. Your relationship with each provider (Mailflare, Microsoft or Google) is governed by their own terms.</p>",
        },
        {
          title: "5. Acceptable use",
          content:
            "<p>You may not use SuperEagleMail to:</p><ul><li>Send spam, unsolicited bulk email, phishing or malware</li><li>Impersonate someone else or send from addresses that are not yours (we only allow senders your provider confirms as yours)</li><li>Access third-party email accounts without their permission</li><li>Interfere with the service or try to reach other users' data</li></ul><p>To protect the service we apply usage limits, for example on emails sent per hour.</p>",
        },
        {
          title: "6. Your content",
          content:
            "<p>Your emails are yours. We do not store their content on our servers: we fetch it from your provider each time you open it. What we do store (your identities, alias assignments and snoozed emails) is used only to make the app work.</p>",
        },
        {
          title: "7. Plans",
          content:
            "<p>SuperEagleMail is free: it has no paid plans, subscriptions or in-app purchases.</p>",
        },
        {
          title: "8. Availability and liability",
          content:
            "<p>SuperEagleMail is under development and is provided “as is”, with no guarantee of being always available or free of errors. It also depends on your email provider responding. We are not liable for emails that are not received, are delayed or are sent by mistake, nor for indirect damages arising from using the app. Always keep direct access to your email provider.</p>",
        },
        {
          title: "9. Leaving and suspension",
          content:
            "<p>You can stop using SuperEagleMail and remove all your email accounts and data whenever you want (see the data deletion page). We may suspend access for anyone who breaks these terms or puts the service or other people at risk.</p>",
        },
        {
          title: "10. Changes, governing law and contact",
          content:
            "<p>If we change these terms in a relevant way, we will update this page and its date and let you know in the app. They are governed by Colombian law. Before any formal claim, write to <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
  },
  privacyPolicy: {
    es: {
      lastUpdated: "6 de diciembre de 2026",
      sections: [
        {
          title: "1. Responsable",
          content:
            "<p>SuperEagleMail es un gestor de correo multicuenta desarrollado por David Yepes (@Davidyero), que es el responsable de tus datos. Para cualquier asunto de privacidad: <strong>support@davidyero.com</strong>.</p>",
        },
        {
          title: "2. Lo más importante",
          content:
            "<ul><li><strong>No guardamos el contenido de tus correos.</strong> Asuntos, textos, adjuntos y remitentes se leen de tu proveedor en el momento en que los abres y no se almacenan en nuestra base de datos.</li><li><strong>Las credenciales de tus cuentas de correo se guardan cifradas</strong> (AES-256-GCM) y nunca se devuelven a la app, ni aparecen en registros ni en mensajes de error.</li><li><strong>No hay contraseña de SuperEagleMail:</strong> entras con tu propio correo.</li><li><strong>Puedes borrarlo todo</strong> quitando todos tus correos y datos: se borran de inmediato los correos conectados con sus credenciales y todo lo demás.</li><li>No vendemos tus datos, no los usamos para publicidad y no te perfilamos.</li></ul>",
        },
        {
          title: "3. Qué datos guardamos",
          content:
            "<ul><li><strong>Tu perfil en SuperEagleMail:</strong> se crea solo cuando conectas tu primer correo. Guarda la dirección de ese correo, el nombre que nos dé tu proveedor (si no da ninguno, usamos la parte de la dirección antes de la @), el idioma, la plataforma desde la que entraste por primera vez (web, Android o iOS), la fecha del último acceso, el nombre visible que elijas y si quieres recibir avisos. No hay contraseña de SuperEagleMail.</li><li><strong>Cuentas de correo que conectas:</strong> proveedor, dirección, nombre visible, servidor y las credenciales de acceso (la contraseña de aplicación en Mailflare, o los tokens de acceso en Google y Microsoft), siempre cifradas. También sus ajustes: la firma que escribas, el remitente por defecto para correos nuevos, el modo de sincronización y si los adjuntos se descargan solo con wifi.</li><li><strong>Tu organización:</strong> tus identidades (nombre, color y si quieres avisos de cada una), qué alias va a cada identidad, a qué identidad moviste un correo concreto y hasta cuándo lo pospusiste (de esos correos solo guardamos su identificador, nunca su contenido).</li><li><strong>Adjuntos que envías:</strong> mientras redactas, el nombre, el tipo y el tamaño del archivo y el identificador que le da tu proveedor; el archivo en sí no se guarda (ver «Tus correos»).</li><li><strong>Avisos en el navegador:</strong> si los activas en la web, la dirección de avisos que crea tu navegador, sus claves y el tipo de navegador.</li><li><strong>Sesión y seguridad:</strong> sesiones abiertas y el código de un solo uso con el que se completa la entrada (caduca en 60 segundos), guardados de forma que no se pueden leer.</li></ul><p><strong>País aproximado:</strong> cuando entras por primera vez deducimos el país a partir de la dirección IP de esa conexión, con una base de datos que está en nuestro propio servidor (no se consulta a terceros). Solo guardamos el país (por ejemplo, «Colombia»); la dirección IP no se guarda. Es un dato orientativo para estadísticas internas.</p>",
        },
        {
          title: "4. Tus correos",
          content:
            "<p>Para mostrarte la bandeja, SuperEagleMail pide a tu proveedor los mensajes en el momento y te los muestra: no se copian a nuestra base de datos. Antes de mostrarte un correo, nuestro servidor limpia su HTML para quitar código peligroso y bloquea las imágenes remotas hasta que tú pidas verlas, para que nadie sepa cuándo lo abres. Cuando envías un correo, lo hacemos a través de tu proveedor y solo desde direcciones que él confirma como tuyas.</p><p><strong>Resúmenes.</strong> Los resúmenes de cada espacio (compras, suscripciones, bancos…) los calcula nuestro servidor con reglas fijas en el momento en que los pides, sin inteligencia artificial ni servicios externos, y no se guardan.</p><p><strong>Adjuntos.</strong> Cuando adjuntas un archivo, pasa por la memoria de nuestro servidor y se entrega al momento a tu proveedor: nunca se escribe en disco ni en la base de datos. Lo mismo al abrir un adjunto recibido: se pasa directo de tu proveedor a tu dispositivo. No se pueden adjuntar archivos ejecutables o instaladores, y el límite es de 20 MB por archivo.</p>",
        },
        {
          title: "5. Permisos del teléfono",
          content:
            "<p>La app móvil solo pide estos permisos, y solo cuando usas la función que los necesita:</p><ul><li><strong>Cámara:</strong> para hacer una foto y adjuntarla a un correo.</li><li><strong>Fotos:</strong> para elegir fotos o vídeos y adjuntarlos. Solo se lee lo que eliges.</li><li><strong>Face ID o huella:</strong> si activas el bloqueo, para desbloquear la app y abrir adjuntos. La comprobación la hace tu teléfono: nunca recibimos tus datos biométricos.</li></ul><p>Nada de esto sale de tu dispositivo, salvo los archivos que tú decides adjuntar y enviar. Puedes retirar cualquier permiso en los ajustes del teléfono.</p>",
        },
        {
          title: "6. Gmail y Outlook",
          content:
            "<p>Las cuentas de Gmail y Outlook se conectan con el inicio de sesión oficial de Google o Microsoft (OAuth): nunca vemos tu contraseña de esas cuentas, solo recibimos tokens de acceso, que guardamos cifrados. Pedimos solo los permisos que necesita un gestor de correo:</p><ul><li><strong>Google:</strong> tu dirección y tu nombre (openid, email y profile), leer y organizar tu correo (gmail.modify: marcar como leído, archivar, mover) y enviar los correos que escribes (gmail.send). Mientras Google revisa la app, Gmail solo está disponible para usuarios de prueba autorizados.</li><li><strong>Microsoft:</strong> tu dirección y tu nombre (User.Read), leer y organizar tu correo (Mail.ReadWrite), enviar los correos que escribes (Mail.Send) y seguir conectado sin pedirte entrar cada vez (offline_access).</li></ul><p>Puedes revocarlos desconectando la cuenta en SuperEagleMail o desde los ajustes de seguridad de tu cuenta de Google o Microsoft.</p><p>El uso que hace SuperEagleMail de la información recibida de las API de Google se ajusta a la <a href=\"https://developers.google.com/terms/api-services-user-data-policy\">Política de datos de usuario de los servicios de API de Google</a>, incluidos sus requisitos de uso limitado. Los datos de Google solo se usan para mostrarte y gestionar tu correo dentro de la app; no se usan para publicidad ni para entrenar modelos de inteligencia artificial, no los lee ninguna persona salvo que nos lo pidas para soporte o lo exija la ley, y no se transfieren a terceros salvo lo necesario para prestar el servicio.</p>",
        },
        {
          title: "7. Para qué usamos los datos",
          content:
            "<p>Para prestar el servicio: dejarte entrar con tu correo y proteger tu acceso, conectar tus cuentas de correo, clasificar los mensajes por identidades, posponer correos, enviar los que escribes y avisarte de correos nuevos si lo activas. Además, para mantenerlo seguro y estable: límites de uso contra abusos, métricas técnicas del servidor y corrección de errores.</p>",
        },
        {
          title: "8. Con quién se comparten",
          content:
            "<p>Solo con los proveedores que hacen funcionar el servicio, cada uno con lo que necesita:</p><ul><li><strong>Render</strong>: servidor y base de datos.</li><li><strong>Cloudflare</strong>: alojamiento de la web.</li><li><strong>Google Fonts</strong> e <strong>Iconify</strong>: la web descarga de sus servidores la tipografía y los iconos, así que reciben la dirección IP de tu navegador; no reciben ningún otro dato tuyo ni de tus correos.</li><li><strong>El servicio de avisos de tu navegador</strong> (Google, Mozilla, Apple o Microsoft, según el navegador): si activas los avisos, entrega un aviso cifrado con el nombre de la identidad y cuántos correos nuevos hay; nunca el remitente, el asunto ni el contenido.</li><li><strong>PostHog</strong>: métricas técnicas del servidor. Recibe por cada petición la ruta (sin datos), el resultado, la duración, el tipo de cliente y un identificador interno tuyo; nunca tu correo ni el contenido de tus mensajes. PostHog puede usar la IP de la conexión para estimar un país aproximado.</li><li><strong>Tus proveedores de correo</strong> (Google, Microsoft y Mailflare): SuperEagleMail se conecta a ellos en tu nombre.</li></ul><p>Tenemos previsto añadir informes de errores y estadísticas de uso (Sentry y Firebase de Google); cuando lo hagamos, actualizaremos esta política antes. Estos proveedores pueden estar fuera de Colombia, principalmente en Estados Unidos; al usar SuperEagleMail autorizas esa transferencia, que se hace con proveedores que aplican medidas de seguridad adecuadas.</p>",
        },
        {
          title: "9. Lo que no hacemos",
          content:
            "<ul><li>No guardamos ni analizamos el contenido de tus correos en nuestros servidores.</li><li>No vendemos ni alquilamos tus datos.</li><li>No mostramos publicidad.</li><li>No usamos inteligencia artificial con tus correos. Si algún día lo ofrecemos (por ejemplo, para resumir importes o pedidos), será una opción aparte, desactivada por defecto, que te pediremos aceptar expresamente, y actualizaremos antes esta política.</li></ul>",
        },
        {
          title: "10. Datos guardados en tu dispositivo",
          content:
            "<p>Guardamos en tu navegador o teléfono tu sesión (en el teléfono, en su almacén seguro), el idioma, el tema claro u oscuro y si activaste el bloqueo con Face ID o huella. Los adjuntos que abres en el teléfono se guardan en su caché temporal para poder verlos o compartirlos, y el sistema la vacía cuando necesita espacio. Son necesarios para que la app funcione; no usamos cookies de publicidad ni de seguimiento.</p>",
        },
        {
          title: "11. Base legal",
          content:
            "<p>Tratamos tus datos para prestarte el servicio que pides al conectar tu correo, con tu autorización (que das al aceptar esta política al entrar, y al conectar cada cuenta de correo) y por nuestro interés legítimo en mantener la app segura y sin fallos.</p>",
        },
        {
          title: "12. Cuánto tiempo los conservamos",
          content:
            "<p>Mientras uses SuperEagleMail. Las sesiones caducan a los 30 días sin uso y el código de entrada a los 60 segundos. Los datos de un adjunto que estás enviando se borran al enviar el correo; si no lo envías, caducan a las 24 horas y se eliminan después. Si desconectas una cuenta de correo, borramos al momento sus credenciales y su configuración. Si quitas todos tus correos y datos, lo borramos todo de inmediato.</p><p>Las copias de seguridad de la base de datos que hace nuestro proveedor tienen una retención limitada y se sobrescriben solas. Los registros técnicos de Render se conservan según su retención, y los eventos de PostHog hasta 1 año.</p>",
        },
        {
          title: "13. Tus derechos y cómo borrar tus datos",
          content:
            '<p>Conforme a la Ley 1581 de 2012 de Colombia y a las normas que te apliquen, puedes conocer, actualizar, rectificar y pedir que eliminemos tus datos, y revocar tu autorización. Escríbenos a <strong>support@davidyero.com</strong> desde uno de los correos que conectaste y responderemos en los plazos que fija la ley.</p><p>Para borrar todos tus datos, sigue los pasos de <a href="https://davidyero.com/app/supereaglemail/delete-account">davidyero.com/app/supereaglemail/delete-account</a>.</p>',
        },
        {
          title: "14. Seguridad",
          content:
            "<p>Todas las conexiones van cifradas (HTTPS). Las credenciales de tus cuentas de correo se guardan cifradas con una clave que solo tiene el servidor, la entrada con Google y Microsoft usa PKCE y códigos de un solo uso, y cada consulta se limita a tus propios datos. Ningún sistema es infalible; si detectas un problema de seguridad, escríbenos a support@davidyero.com.</p>",
        },
        {
          title: "15. Edad",
          content:
            "<p>SuperEagleMail no está dirigido a menores de 16 años y no recogemos sus datos a sabiendas. Si crees que un menor nos ha dado datos, escríbenos a support@davidyero.com y los eliminaremos.</p>",
        },
        {
          title: "16. Cambios y contacto",
          content:
            "<p>Si cambia algo relevante, actualizaremos esta página y su fecha y te avisaremos en la app. Para cualquier duda: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 6, 2026",
      sections: [
        {
          title: "1. Controller",
          content:
            "<p>SuperEagleMail is a multi-account email manager developed by David Yepes (@Davidyero), who is the controller of your data. For anything privacy related: <strong>support@davidyero.com</strong>.</p>",
        },
        {
          title: "2. The key points",
          content:
            "<ul><li><strong>We do not store the content of your emails.</strong> Subjects, bodies, attachments and senders are read from your provider when you open them and are not saved in our database.</li><li><strong>The credentials of your email accounts are stored encrypted</strong> (AES-256-GCM) and are never sent back to the app, written to logs or shown in error messages.</li><li><strong>There is no SuperEagleMail password:</strong> you get in with your own email.</li><li><strong>You can delete everything</strong> by removing all your email accounts and data: the connected email accounts with their credentials and everything else are erased immediately.</li><li>We do not sell your data, use it for advertising or profile you.</li></ul>",
        },
        {
          title: "3. What we store",
          content:
            "<ul><li><strong>Your SuperEagleMail profile:</strong> created automatically when you connect your first email. It holds that email's address, the name your provider gives us (if it gives none, we use the part of the address before the @), language, the platform you first got in from (web, Android or iOS), the date of your last access, the display name you choose and whether you want notifications. There is no SuperEagleMail password.</li><li><strong>Email accounts you connect:</strong> provider, address, display name, server and the access credentials (the app password for Mailflare, or the access tokens for Google and Microsoft), always encrypted. Also their settings: the signature you write, the default sender for new emails, the sync mode and whether attachments download only on Wi-Fi.</li><li><strong>Your organisation:</strong> your identities (name, colour and whether you want notifications for each), which alias goes to each identity, which identity you moved a specific email to and until when you snoozed it (for those emails we only keep their identifier, never their content).</li><li><strong>Attachments you send:</strong> while you compose, the file's name, type and size and the identifier your provider gives it; the file itself is not stored (see “Your emails”).</li><li><strong>Browser notifications:</strong> if you turn them on in the web app, the notification address your browser creates, its keys and the browser type.</li><li><strong>Session and security:</strong> open sessions and the one-time code that completes your sign-in (it expires in 60 seconds), stored in a form that cannot be read.</li></ul><p><strong>Approximate country:</strong> the first time you get in we infer the country from the IP address of that connection, with a database hosted on our own server (no third party is queried). We only store the country (for example, \"Colombia\"); the IP address is not stored. It is an approximate figure for internal statistics.</p>",
        },
        {
          title: "4. Your emails",
          content:
            "<p>To show your inbox, SuperEagleMail asks your provider for the messages on the spot and shows them to you: they are not copied into our database. Before showing you an email, our server cleans its HTML to remove dangerous code and blocks remote images until you ask to see them, so nobody can tell when you open it. When you send an email, we do it through your provider and only from addresses it confirms as yours.</p><p><strong>Summaries.</strong> The summaries of each space (shopping, subscriptions, banks…) are worked out by our server with fixed rules when you ask for them, without artificial intelligence or outside services, and are not stored.</p><p><strong>Attachments.</strong> When you attach a file, it passes through our server's memory and is handed straight to your provider: it is never written to disk or to the database. The same goes for opening a received attachment: it streams directly from your provider to your device. Executable files and installers cannot be attached, and the limit is 20 MB per file.</p>",
        },
        {
          title: "5. Phone permissions",
          content:
            "<p>The mobile app only asks for these permissions, and only when you use the feature that needs them:</p><ul><li><strong>Camera:</strong> to take a photo and attach it to an email.</li><li><strong>Photos:</strong> to pick photos or videos and attach them. Only what you pick is read.</li><li><strong>Face ID or fingerprint:</strong> if you turn on the lock, to unlock the app and open attachments. Your phone does the check: we never receive your biometric data.</li></ul><p>None of this leaves your device, except the files you choose to attach and send. You can withdraw any permission in your phone's settings.</p>",
        },
        {
          title: "6. Gmail and Outlook",
          content:
            "<p>Gmail and Outlook accounts are connected with Google's or Microsoft's official sign-in (OAuth): we never see the password of those accounts, we only receive access tokens, which we store encrypted. We only ask for the permissions an email client needs:</p><ul><li><strong>Google:</strong> your address and name (openid, email and profile), reading and organising your mail (gmail.modify: mark as read, archive, move) and sending the emails you write (gmail.send). While Google reviews the app, Gmail is only available to authorised test users.</li><li><strong>Microsoft:</strong> your address and name (User.Read), reading and organising your mail (Mail.ReadWrite), sending the emails you write (Mail.Send) and staying connected without asking you to sign in every time (offline_access).</li></ul><p>You can revoke them by disconnecting the account in SuperEagleMail or from the security settings of your Google or Microsoft account.</p><p>SuperEagleMail's use of information received from Google APIs will adhere to the <a href=\"https://developers.google.com/terms/api-services-user-data-policy\">Google API Services User Data Policy</a>, including the Limited Use requirements. Google data is used only to show and manage your email inside the app; it is not used for advertising or to train artificial intelligence models, no person reads it unless you ask us to for support or the law requires it, and it is not transferred to third parties except as needed to provide the service.</p>",
        },
        {
          title: "7. What we use the data for",
          content:
            "<p>To run the service: let you in with your email and protect your access, connect your email accounts, sort messages by identity, snooze emails, send the ones you write and notify you of new emails if you turn that on. Also to keep it safe and stable: usage limits against abuse, technical server metrics and fixing errors.</p>",
        },
        {
          title: "8. Who it is shared with",
          content:
            "<p>Only with the providers that keep the service running, each with just what it needs:</p><ul><li><strong>Render</strong>: server and database.</li><li><strong>Cloudflare</strong>: web hosting.</li><li><strong>Google Fonts</strong> and <strong>Iconify</strong>: the website downloads its typeface and icons from their servers, so they receive your browser's IP address; they receive no other data about you or your emails.</li><li><strong>Your browser's push service</strong> (Google, Mozilla, Apple or Microsoft, depending on the browser): if you turn on notifications, it delivers an encrypted notice with the identity name and how many new emails there are; never the sender, subject or content.</li><li><strong>PostHog</strong>: technical server metrics. For each request it receives the route (without data), the result, the duration, the client type and an internal identifier for you; never your email or the content of your messages. PostHog may use the connection's IP address to estimate an approximate country.</li><li><strong>Your email providers</strong> (Google, Microsoft and Mailflare): SuperEagleMail connects to them on your behalf.</li></ul><p>We plan to add error reports and usage statistics (Sentry and Google's Firebase); when we do, we will update this policy first. These providers may be outside Colombia, mainly in the United States; by using SuperEagleMail you authorise that transfer, which is made with providers that apply appropriate security measures.</p>",
        },
        {
          title: "9. What we don't do",
          content:
            "<ul><li>We do not store or analyse the content of your emails on our servers.</li><li>We do not sell or rent your data.</li><li>We do not show advertising.</li><li>We do not use artificial intelligence on your emails. If we ever offer it (for example, to summarise amounts or orders), it will be a separate option, off by default, that we will ask you to accept explicitly, and we will update this policy first.</li></ul>",
        },
        {
          title: "10. Data stored on your device",
          content:
            "<p>We store your session (on the phone, in its secure storage), language, light or dark theme and whether you turned on the Face ID or fingerprint lock in your browser or phone. Attachments you open on the phone are kept in its temporary cache so you can view or share them, and the system clears it when it needs space. They are needed for the app to work; we do not use advertising or tracking cookies.</p>",
        },
        {
          title: "11. Legal basis",
          content:
            "<p>We process your data to provide the service you ask for when you connect your email, with your authorisation (given when you accept this policy as you get in, and when you connect each email account) and on our legitimate interest in keeping the app secure and free of failures.</p>",
        },
        {
          title: "12. How long we keep it",
          content:
            "<p>For as long as you use SuperEagleMail. Sessions expire after 30 days without use and the sign-in code after 60 seconds. The details of an attachment you are sending are deleted when the email is sent; if you don't send it, they expire after 24 hours and are removed afterwards. If you disconnect an email account, we immediately delete its credentials and settings. If you remove all your email accounts and data, we erase everything immediately.</p><p>The database backups made by our provider have limited retention and are overwritten automatically. Render's technical logs are kept according to its retention, and PostHog events for up to 1 year.</p>",
        },
        {
          title: "13. Your rights and how to delete your data",
          content:
            '<p>Under Colombia\'s Law 1581 of 2012 and any rules that apply to you, you can access, update, correct and ask us to delete your data, and withdraw your authorisation. Write to <strong>support@davidyero.com</strong> from one of the email addresses you connected and we will reply within the legal deadlines.</p><p>To delete all your data, follow the steps at <a href="https://davidyero.com/app/supereaglemail/delete-account">davidyero.com/app/supereaglemail/delete-account</a>.</p>',
        },
        {
          title: "14. Security",
          content:
            "<p>All connections are encrypted (HTTPS). Your email account credentials are encrypted with a key only the server holds, signing in with Google and Microsoft uses PKCE and one-time codes, and every query is limited to your own data. No system is infallible; if you spot a security problem, write to support@davidyero.com.</p>",
        },
        {
          title: "15. Age",
          content:
            "<p>SuperEagleMail is not aimed at children under 16 and we do not knowingly collect their data. If you believe a minor has given us data, write to support@davidyero.com and we will delete it.</p>",
        },
        {
          title: "16. Changes and contact",
          content:
            "<p>If something relevant changes, we will update this page and its date and let you know in the app. For any question: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
  },
  accountDeletion: {
    es: {
      lastUpdated: "6 de diciembre de 2026",
      sections: [
        {
          title: "1. De qué aplicación hablamos",
          content:
            "<p>Esta página explica cómo borrar todos tus datos de <strong>SuperEagleMail</strong>, el gestor de correo multicuenta desarrollado por David Yepes (@Davidyero), disponible en <strong>supereaglemail.davidyero.dev</strong> y en su aplicación móvil, y qué se borra. SuperEagleMail no tiene cuenta ni contraseña propias: tus datos cuelgan de los correos que conectaste.</p>",
        },
        {
          title: "2. Desde la app o la web",
          content:
            "<p>Es la vía más rápida y el borrado es inmediato:</p><ol><li>Abre SuperEagleMail, en la web o en la app.</li><li>Ve a <strong>Ajustes</strong> → <strong>Tus correos</strong>.</li><li>Toca <strong>Quitar todos mis correos y datos</strong>.</li><li>Confirma escribiendo tu dirección de correo.</li></ol>",
        },
        {
          title: "3. Si no puedes entrar",
          content:
            "<p>Escríbenos a <strong>support@davidyero.com</strong> desde uno de los correos que conectaste con el asunto «Borrar mis datos de SuperEagleMail». Usamos esa dirección para comprobar que los datos son tuyos, los borramos en un plazo máximo de <strong>30 días</strong> y te confirmamos por correo. No necesitas tener la app instalada.</p>",
        },
        {
          title: "4. Qué se borra",
          content:
            "<p>Se borran de forma permanente y de inmediato:</p><ul><li>Tu perfil: la dirección de tu primer correo, el nombre que dio tu proveedor y el idioma.</li><li>Todas las cuentas de correo conectadas, <strong>con sus credenciales cifradas</strong>.</li><li>Tus identidades, la asignación de alias, los correos pospuestos o movidos de identidad, tus ajustes (firma, avisos, nombre visible) y los datos de adjuntos pendientes.</li><li>Los avisos del navegador que hubieras activado, tus sesiones abiertas y los códigos de entrada.</li></ul>",
        },
        {
          title: "5. Qué no se toca",
          content:
            "<p><strong>Tus correos siguen en tu proveedor</strong> (Mailflare, Outlook o Gmail): SuperEagleMail nunca guardó su contenido, así que borrar tus datos de SuperEagleMail no borra ningún mensaje de tu buzón. Si conectaste Gmail u Outlook, también puedes retirar el acceso de SuperEagleMail desde los ajustes de seguridad de esa cuenta.</p><p>Las copias de seguridad de la base de datos que hace nuestro proveedor tienen una retención limitada y se sobrescriben solas. Los registros técnicos del servidor, que no incluyen el contenido de tus correos, se conservan según la retención del proveedor. Los eventos de métricas técnicas que recibe PostHog (ruta, resultado, duración, tipo de cliente y un identificador interno, nunca tu correo ni tus mensajes) no se borran al instante: se conservan hasta 1 año y después se eliminan solos.</p>",
        },
        {
          title: "6. Si prefieres borrar solo una parte",
          content:
            "<p>No hace falta borrarlo todo para quitar un solo correo: quítalo desde <strong>Ajustes</strong> → <strong>Tus correos</strong> y borramos al momento sus credenciales.</p>",
        },
        {
          title: "7. Contacto",
          content:
            "<p>Cualquier duda sobre el borrado de tus datos: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 6, 2026",
      sections: [
        {
          title: "1. Which app this is about",
          content:
            "<p>This page explains how to delete all your data from <strong>SuperEagleMail</strong>, the multi-account email manager developed by David Yepes (@Davidyero), available at <strong>supereaglemail.davidyero.dev</strong> and in its mobile app, and what is erased. SuperEagleMail has no account or password of its own: your data hangs off the email accounts you connected.</p>",
        },
        {
          title: "2. From the app or the web",
          content:
            "<p>It is the fastest way and deletion is immediate:</p><ol><li>Open SuperEagleMail, on the web or in the app.</li><li>Go to <strong>Settings</strong> → <strong>Your email accounts</strong>.</li><li>Tap <strong>Remove all my email accounts and data</strong>.</li><li>Confirm by typing your email address.</li></ol>",
        },
        {
          title: "3. If you cannot sign in",
          content:
            "<p>Write to <strong>support@davidyero.com</strong> from one of the email addresses you connected with the subject “Delete my SuperEagleMail data”. We use that address to verify the data is yours, delete it within <strong>30 days</strong> at most and confirm by email. You do not need to have the app installed.</p>",
        },
        {
          title: "4. What gets deleted",
          content:
            "<p>The following is permanently and immediately erased:</p><ul><li>Your profile: your first email's address, the name your provider gave and your language.</li><li>Every connected email account, <strong>including its encrypted credentials</strong>.</li><li>Your identities, alias assignments, snoozed or re-sorted emails, your settings (signature, notifications, display name) and pending attachment details.</li><li>Any browser notifications you turned on, your open sessions and sign-in codes.</li></ul>",
        },
        {
          title: "5. What is not touched",
          content:
            "<p><strong>Your emails stay with your provider</strong> (Mailflare, Outlook or Gmail): SuperEagleMail never stored their content, so deleting your SuperEagleMail data does not delete any message from your mailbox. If you connected Gmail or Outlook, you can also remove SuperEagleMail's access from that account's security settings.</p><p>The database backups made by our provider have limited retention and are overwritten automatically. Server technical logs, which do not include the content of your emails, are kept according to the provider's retention. The technical metric events PostHog receives (route, result, duration, client type and an internal identifier, never your email or your messages) are not erased immediately: they are kept for up to 1 year and then deleted automatically.</p>",
        },
        {
          title: "6. If you only want part of it gone",
          content:
            "<p>You do not need to delete everything to remove a single email account: remove it from <strong>Settings</strong> → <strong>Your email accounts</strong> and we immediately delete its credentials.</p>",
        },
        {
          title: "7. Contact",
          content:
            "<p>Any question about deleting your data: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
  },
};

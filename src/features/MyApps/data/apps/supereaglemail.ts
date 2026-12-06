import { type App } from "../../Screens/MyAppsScreen/MyAppsScreen.types";
import { appIcon } from "./appIcon";
import { SIGNUP_COUNTRY } from "./signupCountry";

// SuperEagleMail: el mismo nombre en tiendas, hub y dentro de la app (bundle com.davidyero.supereaglemail).
// Antes Coolmail (repos y dominio del backend siguen con ese nombre; el slug viejo
// redirige por `slugAliases`). Aún no está en las tiendas: sin enlaces de App Store
// ni Google Play.
// Los legales van ya porque la web y la app los enlazan desde el registro.
//
// Lo que refleja el contrato (coolmail-web/docs/API.md y el dominio `coolmail` del
// backend): credenciales de los proveedores cifradas (AES-256-GCM), el contenido de
// los correos NO se guarda (se lee bajo demanda) y DELETE /me borra todo en cascada.
//
// PENDIENTE de David (2026-12-06), revisar estos textos cuando se decida:
// - Edad mínima: 16 años, propuesta sin confirmar.
// - Planes de pago: NO. David decidió (2026-12-06) que es gratis.
// - Publicidad (AdMob): hoy no hay.
// - IA para los resúmenes de la fase 2: sin decidir; si se usa, recibe contenido de
//   correos y necesita consentimiento aparte y un cambio de esta política.
// - Retención de copias de Render: sin cifra hasta comprobar el plan.
// - Sentry y Firebase (Analytics/Crashlytics): previstos, aún no integrados.
// - Botón «Eliminar cuenta» en Ajustes de la web y la app: el endpoint existe; la
//   pantalla tiene que existir antes de publicar estos textos.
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
            "<p>SuperEagleMail es un gestor de correo que reúne en una sola bandeja tus cuentas de correo (Mailflare y, más adelante, Outlook y Gmail) y las ordena por identidades: Bancos, Compras, Suscripciones, Trabajo, etc. SuperEagleMail <strong>no es un proveedor de correo</strong>: tus mensajes siguen viviendo en tu proveedor, y SuperEagleMail los lee y envía en tu nombre solo cuando lo usas.</p>",
        },
        {
          title: "2. Aceptación",
          content:
            "<p>Estos términos regulan el uso de SuperEagleMail en la web (supereaglemail.davidyero.dev) y en su aplicación móvil. Al crear una cuenta, los aceptas junto con la Política de privacidad.</p>",
        },
        {
          title: "3. Tu cuenta",
          content:
            "<p>Necesitas una cuenta de SuperEagleMail con datos reales y tener al menos 16 años. Eres responsable de tu contraseña y de lo que se haga desde tu cuenta. Avísanos a support@davidyero.com si detectas un uso no autorizado.</p>",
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
            "<p>Puedes dejar de usar SuperEagleMail y eliminar tu cuenta cuando quieras (ver la página de eliminación de cuenta). Podemos suspender cuentas que incumplan estos términos o pongan en riesgo el servicio o a otras personas.</p>",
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
            "<p>SuperEagleMail is an email manager that brings your email accounts (Mailflare and, later, Outlook and Gmail) into a single inbox and sorts them by identities: Banks, Shopping, Subscriptions, Work and so on. SuperEagleMail <strong>is not an email provider</strong>: your messages stay with your provider, and SuperEagleMail reads and sends them on your behalf only while you use it.</p>",
        },
        {
          title: "2. Acceptance",
          content:
            "<p>These terms govern the use of SuperEagleMail on the web (supereaglemail.davidyero.dev) and in its mobile app. By creating an account you accept them, together with the Privacy Policy.</p>",
        },
        {
          title: "3. Your account",
          content:
            "<p>You need a SuperEagleMail account with real details and you must be at least 16 years old. You are responsible for your password and for everything done from your account. Tell us at support@davidyero.com if you notice unauthorised use.</p>",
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
            "<p>You can stop using SuperEagleMail and delete your account whenever you want (see the account deletion page). We may suspend accounts that break these terms or put the service or other people at risk.</p>",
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
            "<ul><li><strong>No guardamos el contenido de tus correos.</strong> Asuntos, textos, adjuntos y remitentes se leen de tu proveedor en el momento en que los abres y no se almacenan en nuestra base de datos.</li><li><strong>Las credenciales de tus cuentas de correo se guardan cifradas</strong> (AES-256-GCM) y nunca se devuelven a la app, ni aparecen en registros ni en mensajes de error.</li><li><strong>Puedes borrarlo todo</strong> eliminando tu cuenta: se borran de inmediato tu cuenta, las cuentas conectadas con sus credenciales y todo lo demás.</li><li>No vendemos tus datos, no los usamos para publicidad y no te perfilamos.</li></ul>",
        },
        {
          title: "3. Qué datos guardamos",
          content:
            "<ul><li><strong>Tu cuenta de SuperEagleMail:</strong> nombre, apellido, correo, idioma, tu contraseña cifrada (nunca tal cual la escribes), la fecha del último acceso, la plataforma con la que te registraste (web, Android o iOS), el nombre visible que elijas y si quieres recibir avisos.</li><li><strong>Cuentas de correo que conectas:</strong> proveedor, dirección, nombre visible, servidor y las credenciales de acceso (contraseña de aplicación o tokens de acceso), siempre cifradas. También sus ajustes: la firma que escribas, el remitente por defecto para correos nuevos, el modo de sincronización y si los adjuntos se descargan solo con wifi.</li><li><strong>Tu organización:</strong> tus identidades (nombre, color y si quieres avisos de cada una), qué alias va a cada identidad, a qué identidad moviste un correo concreto y hasta cuándo lo pospusiste (de esos correos solo guardamos su identificador, nunca su contenido).</li><li><strong>Adjuntos que envías:</strong> mientras redactas, el nombre, el tipo y el tamaño del archivo y el identificador que le da tu proveedor; el archivo en sí no se guarda (ver «Tus correos»).</li><li><strong>Sesión y seguridad:</strong> sesiones abiertas y códigos de recuperación de contraseña, guardados de forma que no se pueden leer.</li></ul>" +
            SIGNUP_COUNTRY.es,
        },
        {
          title: "4. Tus correos",
          content:
            "<p>Para mostrarte la bandeja, SuperEagleMail pide a tu proveedor los mensajes en el momento y te los muestra: no se copian a nuestra base de datos. Antes de mostrarte un correo, nuestro servidor limpia su HTML para quitar código peligroso y bloquea las imágenes remotas hasta que tú pidas verlas, para que nadie sepa cuándo lo abres. Cuando envías un correo, lo hacemos a través de tu proveedor y solo desde direcciones que él confirma como tuyas.</p><p><strong>Adjuntos.</strong> Cuando adjuntas un archivo, pasa por la memoria de nuestro servidor y se entrega al momento a tu proveedor: nunca se escribe en disco ni en la base de datos. Lo mismo al abrir un adjunto recibido: se pasa directo de tu proveedor a tu dispositivo. No se pueden adjuntar archivos ejecutables o instaladores, y el límite es de 20 MB por archivo.</p>",
        },
        {
          title: "5. Permisos del teléfono",
          content:
            "<p>La app móvil solo pide estos permisos, y solo cuando usas la función que los necesita:</p><ul><li><strong>Cámara:</strong> para hacer una foto y adjuntarla a un correo.</li><li><strong>Fotos:</strong> para elegir fotos o vídeos y adjuntarlos. Solo se lee lo que eliges.</li><li><strong>Face ID o huella:</strong> si activas el bloqueo, para desbloquear la app y abrir adjuntos. La comprobación la hace tu teléfono: nunca recibimos tus datos biométricos.</li></ul><p>Nada de esto sale de tu dispositivo, salvo los archivos que tú decides adjuntar y enviar. Puedes retirar cualquier permiso en los ajustes del teléfono.</p>",
        },
        {
          title: "6. Gmail y Outlook",
          content:
            "<p>Cuando estén disponibles, las cuentas de Gmail y Outlook se conectan con el inicio de sesión oficial de Google o Microsoft (OAuth): nunca vemos tu contraseña de esas cuentas, solo recibimos tokens de acceso, que guardamos cifrados y pedimos con los permisos mínimos necesarios. Puedes revocarlos desconectando la cuenta en SuperEagleMail o desde los ajustes de seguridad de tu cuenta de Google o Microsoft.</p><p>El uso que hace SuperEagleMail de la información recibida de las API de Google se ajusta a la <a href=\"https://developers.google.com/terms/api-services-user-data-policy\">Política de datos de usuario de los servicios de API de Google</a>, incluidos sus requisitos de uso limitado. Los datos de Google solo se usan para mostrarte y gestionar tu correo dentro de la app; no se usan para publicidad ni para entrenar modelos de inteligencia artificial, no los lee ninguna persona salvo que nos lo pidas para soporte o lo exija la ley, y no se transfieren a terceros salvo lo necesario para prestar el servicio.</p>",
        },
        {
          title: "7. Para qué usamos los datos",
          content:
            "<p>Para prestar el servicio: crear y proteger tu cuenta, conectar tus cuentas de correo, clasificar los mensajes por identidades, posponer correos, enviar los que escribes y mandarte los correos de recuperación de contraseña. Además, para mantenerlo seguro y estable: límites de uso contra abusos, métricas técnicas del servidor y corrección de errores.</p>",
        },
        {
          title: "8. Con quién se comparten",
          content:
            "<p>Solo con los proveedores que hacen funcionar el servicio, cada uno con lo que necesita:</p><ul><li><strong>Render</strong>: servidor y base de datos.</li><li><strong>Cloudflare</strong>: alojamiento de la web.</li><li><strong>Google Fonts</strong> e <strong>Iconify</strong>: la web descarga de sus servidores la tipografía y los iconos, así que reciben la dirección IP de tu navegador; no reciben ningún dato de tu cuenta ni de tus correos.</li><li><strong>Resend</strong>: envío de los correos de recuperación de contraseña.</li><li><strong>PostHog</strong>: métricas técnicas del servidor. Recibe por cada petición la ruta (sin datos), el resultado, la duración, el tipo de cliente y un identificador interno de tu cuenta; nunca tu correo ni el contenido de tus mensajes. PostHog puede usar la IP de la conexión para estimar un país aproximado.</li><li><strong>Tus proveedores de correo</strong> (Mailflare y, cuando estén disponibles, Microsoft y Google): SuperEagleMail se conecta a ellos en tu nombre.</li></ul><p>Tenemos previsto añadir informes de errores y estadísticas de uso (Sentry y Firebase de Google); cuando lo hagamos, actualizaremos esta política antes. Estos proveedores pueden estar fuera de Colombia, principalmente en Estados Unidos; al usar SuperEagleMail autorizas esa transferencia, que se hace con proveedores que aplican medidas de seguridad adecuadas.</p>",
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
            "<p>Tratamos tus datos para prestarte el servicio que pides al crear tu cuenta, con tu autorización (que das al registrarte y aceptar esta política, y al conectar cada cuenta de correo) y por nuestro interés legítimo en mantener la app segura y sin fallos.</p>",
        },
        {
          title: "12. Cuánto tiempo los conservamos",
          content:
            "<p>Mientras tu cuenta esté activa. Las sesiones caducan a los 30 días sin uso y los códigos de recuperación a los 15 minutos. Los datos de un adjunto que estás enviando se borran al enviar el correo; si no lo envías, caducan a las 24 horas y se eliminan después. Si desconectas una cuenta de correo, borramos al momento sus credenciales y su configuración. Al eliminar tu cuenta lo borramos todo de inmediato.</p><p>Las copias de seguridad de la base de datos que hace nuestro proveedor tienen una retención limitada y se sobrescriben solas. Los registros técnicos de Render y los eventos de PostHog se conservan según la retención de cada proveedor.</p>",
        },
        {
          title: "13. Tus derechos y cómo eliminar tu cuenta",
          content:
            '<p>Conforme a la Ley 1581 de 2012 de Colombia y a las normas que te apliquen, puedes conocer, actualizar, rectificar y pedir que eliminemos tus datos, y revocar tu autorización. Escríbenos a <strong>support@davidyero.com</strong> desde el correo de tu cuenta y responderemos en los plazos que fija la ley.</p><p>Para eliminar tu cuenta, sigue los pasos de <a href="https://davidyero.com/app/supereaglemail/delete-account">davidyero.com/app/supereaglemail/delete-account</a>.</p>',
        },
        {
          title: "14. Seguridad",
          content:
            "<p>Todas las conexiones van cifradas (HTTPS). Las contraseñas se guardan con un hash fuerte, las credenciales de tus cuentas de correo cifradas con una clave que solo tiene el servidor, y cada consulta se limita a los datos de tu propia cuenta. Ningún sistema es infalible; si detectas un problema de seguridad, escríbenos a support@davidyero.com.</p>",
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
            "<ul><li><strong>We do not store the content of your emails.</strong> Subjects, bodies, attachments and senders are read from your provider when you open them and are not saved in our database.</li><li><strong>The credentials of your email accounts are stored encrypted</strong> (AES-256-GCM) and are never sent back to the app, written to logs or shown in error messages.</li><li><strong>You can delete everything</strong> by deleting your account: your account, the connected accounts with their credentials and everything else are erased immediately.</li><li>We do not sell your data, use it for advertising or profile you.</li></ul>",
        },
        {
          title: "3. What we store",
          content:
            "<ul><li><strong>Your SuperEagleMail account:</strong> first name, last name, email, language, your encrypted password (never as you typed it), the date of your last sign-in, the platform you signed up on (web, Android or iOS), the display name you choose and whether you want notifications.</li><li><strong>Email accounts you connect:</strong> provider, address, display name, server and the access credentials (app password or access tokens), always encrypted. Also their settings: the signature you write, the default sender for new emails, the sync mode and whether attachments download only on Wi-Fi.</li><li><strong>Your organisation:</strong> your identities (name, colour and whether you want notifications for each), which alias goes to each identity, which identity you moved a specific email to and until when you snoozed it (for those emails we only keep their identifier, never their content).</li><li><strong>Attachments you send:</strong> while you compose, the file's name, type and size and the identifier your provider gives it; the file itself is not stored (see “Your emails”).</li><li><strong>Session and security:</strong> open sessions and password-reset codes, stored in a form that cannot be read.</li></ul>" +
            SIGNUP_COUNTRY.en,
        },
        {
          title: "4. Your emails",
          content:
            "<p>To show your inbox, SuperEagleMail asks your provider for the messages on the spot and shows them to you: they are not copied into our database. Before showing you an email, our server cleans its HTML to remove dangerous code and blocks remote images until you ask to see them, so nobody can tell when you open it. When you send an email, we do it through your provider and only from addresses it confirms as yours.</p><p><strong>Attachments.</strong> When you attach a file, it passes through our server's memory and is handed straight to your provider: it is never written to disk or to the database. The same goes for opening a received attachment: it streams directly from your provider to your device. Executable files and installers cannot be attached, and the limit is 20 MB per file.</p>",
        },
        {
          title: "5. Phone permissions",
          content:
            "<p>The mobile app only asks for these permissions, and only when you use the feature that needs them:</p><ul><li><strong>Camera:</strong> to take a photo and attach it to an email.</li><li><strong>Photos:</strong> to pick photos or videos and attach them. Only what you pick is read.</li><li><strong>Face ID or fingerprint:</strong> if you turn on the lock, to unlock the app and open attachments. Your phone does the check: we never receive your biometric data.</li></ul><p>None of this leaves your device, except the files you choose to attach and send. You can withdraw any permission in your phone's settings.</p>",
        },
        {
          title: "6. Gmail and Outlook",
          content:
            "<p>Once available, Gmail and Outlook accounts are connected with Google's or Microsoft's official sign-in (OAuth): we never see the password of those accounts, we only receive access tokens, which we store encrypted and request with the minimum permissions needed. You can revoke them by disconnecting the account in SuperEagleMail or from the security settings of your Google or Microsoft account.</p><p>SuperEagleMail's use of information received from Google APIs will adhere to the <a href=\"https://developers.google.com/terms/api-services-user-data-policy\">Google API Services User Data Policy</a>, including the Limited Use requirements. Google data is used only to show and manage your email inside the app; it is not used for advertising or to train artificial intelligence models, no person reads it unless you ask us to for support or the law requires it, and it is not transferred to third parties except as needed to provide the service.</p>",
        },
        {
          title: "7. What we use the data for",
          content:
            "<p>To run the service: create and protect your account, connect your email accounts, sort messages by identity, snooze emails, send the ones you write and send you password-reset emails. Also to keep it safe and stable: usage limits against abuse, technical server metrics and fixing errors.</p>",
        },
        {
          title: "8. Who it is shared with",
          content:
            "<p>Only with the providers that keep the service running, each with just what it needs:</p><ul><li><strong>Render</strong>: server and database.</li><li><strong>Cloudflare</strong>: web hosting.</li><li><strong>Google Fonts</strong> and <strong>Iconify</strong>: the website downloads its typeface and icons from their servers, so they receive your browser's IP address; they receive no data about your account or your emails.</li><li><strong>Resend</strong>: delivery of password-reset emails.</li><li><strong>PostHog</strong>: technical server metrics. For each request it receives the route (without data), the result, the duration, the client type and an internal identifier of your account; never your email or the content of your messages. PostHog may use the connection's IP address to estimate an approximate country.</li><li><strong>Your email providers</strong> (Mailflare and, once available, Microsoft and Google): SuperEagleMail connects to them on your behalf.</li></ul><p>We plan to add error reports and usage statistics (Sentry and Google's Firebase); when we do, we will update this policy first. These providers may be outside Colombia, mainly in the United States; by using SuperEagleMail you authorise that transfer, which is made with providers that apply appropriate security measures.</p>",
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
            "<p>We process your data to provide the service you ask for when you create your account, with your authorisation (given when you sign up and accept this policy, and when you connect each email account) and on our legitimate interest in keeping the app secure and free of failures.</p>",
        },
        {
          title: "12. How long we keep it",
          content:
            "<p>For as long as your account is active. Sessions expire after 30 days without use and password-reset codes after 15 minutes. The details of an attachment you are sending are deleted when the email is sent; if you don't send it, they expire after 24 hours and are removed afterwards. If you disconnect an email account, we immediately delete its credentials and settings. When you delete your account we erase everything immediately.</p><p>The database backups made by our provider have limited retention and are overwritten automatically. Render's technical logs and PostHog events are kept according to each provider's retention.</p>",
        },
        {
          title: "13. Your rights and how to delete your account",
          content:
            '<p>Under Colombia\'s Law 1581 of 2012 and any rules that apply to you, you can access, update, correct and ask us to delete your data, and withdraw your authorisation. Write to <strong>support@davidyero.com</strong> from your account\'s email address and we will reply within the legal deadlines.</p><p>To delete your account, follow the steps at <a href="https://davidyero.com/app/supereaglemail/delete-account">davidyero.com/app/supereaglemail/delete-account</a>.</p>',
        },
        {
          title: "14. Security",
          content:
            "<p>All connections are encrypted (HTTPS). Passwords are stored with a strong hash, your email account credentials are encrypted with a key only the server holds, and every query is limited to your own account's data. No system is infallible; if you spot a security problem, write to support@davidyero.com.</p>",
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
            "<p>Esta página explica cómo eliminar tu cuenta de <strong>SuperEagleMail</strong>, el gestor de correo multicuenta desarrollado por David Yepes (@Davidyero), disponible en <strong>supereaglemail.davidyero.dev</strong> y en su aplicación móvil, y qué datos se borran.</p>",
        },
        {
          title: "2. Desde la app o la web",
          content:
            "<p>Es la vía más rápida y el borrado es inmediato:</p><ol><li>Abre SuperEagleMail e inicia sesión.</li><li>Ve a <strong>Ajustes</strong> → <strong>Cuenta</strong>.</li><li>Toca <strong>Eliminar cuenta</strong>.</li><li>Confirma con tu contraseña.</li></ol>",
        },
        {
          title: "3. Si no puedes entrar",
          content:
            "<p>Escríbenos a <strong>support@davidyero.com</strong> desde el correo de tu cuenta con el asunto «Eliminar mi cuenta de SuperEagleMail». Usamos esa dirección para comprobar que la cuenta es tuya, la eliminamos en un plazo máximo de <strong>30 días</strong> y te confirmamos por correo. No necesitas tener la app instalada.</p>",
        },
        {
          title: "4. Qué se borra",
          content:
            "<p>Se borran de forma permanente y de inmediato:</p><ul><li>Tu cuenta de SuperEagleMail: nombre, apellido, correo, idioma y contraseña cifrada.</li><li>Todas las cuentas de correo conectadas, <strong>con sus credenciales cifradas</strong>.</li><li>Tus identidades, la asignación de alias, los correos pospuestos o movidos de identidad, tus ajustes (firma, avisos, nombre visible) y los datos de adjuntos pendientes.</li><li>Tus sesiones abiertas y códigos de recuperación.</li></ul>",
        },
        {
          title: "5. Qué no se toca",
          content:
            "<p><strong>Tus correos siguen en tu proveedor</strong> (Mailflare, Outlook o Gmail): SuperEagleMail nunca guardó su contenido, así que eliminar la cuenta de SuperEagleMail no borra ningún mensaje de tu buzón. Si conectaste Gmail u Outlook, también puedes retirar el acceso de SuperEagleMail desde los ajustes de seguridad de esa cuenta.</p><p>Las copias de seguridad de la base de datos que hace nuestro proveedor tienen una retención limitada y se sobrescriben solas. Los registros técnicos del servidor, que no incluyen el contenido de tus correos, se conservan según la retención del proveedor.</p>",
        },
        {
          title: "6. Si prefieres borrar solo una parte",
          content:
            "<p>No hace falta eliminar la cuenta para quitar una cuenta de correo: desconéctala desde la app y borramos al momento sus credenciales.</p>",
        },
        {
          title: "7. Contacto",
          content:
            "<p>Cualquier duda sobre la eliminación de tu cuenta o tus datos: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 6, 2026",
      sections: [
        {
          title: "1. Which app this is about",
          content:
            "<p>This page explains how to delete your <strong>SuperEagleMail</strong> account, the multi-account email manager developed by David Yepes (@Davidyero), available at <strong>supereaglemail.davidyero.dev</strong> and in its mobile app, and what data is erased.</p>",
        },
        {
          title: "2. From the app or the web",
          content:
            "<p>It is the fastest way and deletion is immediate:</p><ol><li>Open SuperEagleMail and sign in.</li><li>Go to <strong>Settings</strong> → <strong>Account</strong>.</li><li>Tap <strong>Delete account</strong>.</li><li>Confirm with your password.</li></ol>",
        },
        {
          title: "3. If you cannot sign in",
          content:
            "<p>Write to <strong>support@davidyero.com</strong> from your account's email address with the subject “Delete my SuperEagleMail account”. We use that address to verify the account is yours, delete it within <strong>30 days</strong> at most and confirm by email. You do not need to have the app installed.</p>",
        },
        {
          title: "4. What gets deleted",
          content:
            "<p>The following is permanently and immediately erased:</p><ul><li>Your SuperEagleMail account: first name, last name, email, language and encrypted password.</li><li>Every connected email account, <strong>including its encrypted credentials</strong>.</li><li>Your identities, alias assignments, snoozed or re-sorted emails, your settings (signature, notifications, display name) and pending attachment details.</li><li>Your open sessions and password-reset codes.</li></ul>",
        },
        {
          title: "5. What is not touched",
          content:
            "<p><strong>Your emails stay with your provider</strong> (Mailflare, Outlook or Gmail): SuperEagleMail never stored their content, so deleting your SuperEagleMail account does not delete any message from your mailbox. If you connected Gmail or Outlook, you can also remove SuperEagleMail's access from that account's security settings.</p><p>The database backups made by our provider have limited retention and are overwritten automatically. Server technical logs, which do not include the content of your emails, are kept according to the provider's retention.</p>",
        },
        {
          title: "6. If you only want part of it gone",
          content:
            "<p>You do not need to delete your account to remove an email account: disconnect it from the app and we immediately delete its credentials.</p>",
        },
        {
          title: "7. Contact",
          content:
            "<p>Any question about deleting your account or your data: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
  },
};

import { type App } from "../../Screens/MyAppsScreen/MyAppsScreen.types";
import { appIcon } from "./appIcon";

// LingoVida aún no está en las tiendas: sin enlaces de App Store ni Google Play.
// Los legales sí van ya, porque la app y la web los enlazan desde el registro.
export const lingovidaApp: App = {
  id: "20",
  name: "LingoVida",
  slug: "lingovida",
  description: "Inglés desde cero para adultos mayores hispanohablantes.",
  logo: appIcon("lingovida"),
  iconBgColor: "#1F5F6B",
  privacyPolicy: {
    es: {
      lastUpdated: "28 de noviembre de 2026",
      sections: [
        {
          title: "1. Introducción y responsable",
          content:
            "<p>Esta Política explica qué datos trata <strong>LingoVida</strong> (la app para iOS y Android y su versión web), para qué los usa, con quién los comparte y cómo puede ejercer sus derechos.</p><p>El responsable del tratamiento es <strong>David Yepes</strong> (@Davidyero), persona natural con domicilio en <strong>Colombia</strong>, que desarrolla y publica LingoVida. El canal de contacto, para privacidad y para todo lo demás, es <strong>support@davidyero.com</strong>.</p>",
        },
        {
          title: "2. Su cuenta",
          content:
            "<p>Para usar LingoVida necesita una cuenta. Puede crearla con correo y contraseña, o entrar con Google o con Apple (en iPhone).</p><ul><li><strong>Datos de la cuenta:</strong> nombre, nombre de usuario, correo electrónico y su contraseña cifrada (nunca guardamos la contraseña tal como la escribe). Si entra con Google o Apple, recibimos de ellos su correo, su nombre y un identificador de su cuenta en ese servicio.</li><li><strong>Datos de funcionamiento:</strong> idioma, zona horaria, la fecha en que aceptó los términos, la fecha de alta, el último acceso y la última actividad, y desde qué plataforma se registró (iOS, Android o web).</li><li><strong>Códigos de verificación:</strong> para confirmar su correo o recuperar su contraseña le enviamos un código de 6 dígitos que caduca a los 15 minutos.</li><li><strong>País aproximado:</strong> al crear su cuenta deducimos el país desde el que se registra a partir de la dirección IP de esa conexión, con una base de datos que está en nuestro propio servidor (no se consulta a terceros). Solo guardamos el país (por ejemplo, «Colombia»); la dirección IP no se guarda. Es un dato orientativo que usamos para estadísticas internas y nunca para decidir precios ni permisos.</li></ul>",
        },
        {
          title: "3. Su aprendizaje",
          content:
            "<p>Para que sus lecciones sigan donde las dejó, en cualquiera de sus dispositivos, guardamos en nuestro servidor:</p><ul><li><strong>Sus preferencias:</strong> tamaño de letra, velocidad del audio, subtítulos, tema claro u oscuro, objetivos (viajar, familia, día a día…), nivel de inglés con el que empieza, minutos diarios y la hora del recordatorio si lo activa.</li><li><strong>Su progreso:</strong> lecciones empezadas y terminadas, las palabras que repasa con sus aciertos y fallos, los días que practica y cuántos minutos, y un registro de su actividad de estudio (por ejemplo, «respondió un ejercicio»).</li></ul><p>La app guarda también una copia en su teléfono o navegador para funcionar sin conexión. Usamos estos datos solo para darle el servicio; no los usamos para publicidad.</p>",
        },
        {
          title: "4. Sugerencias",
          content:
            "<p>Si nos envía una sugerencia desde la app, guardamos el texto que escribe, la plataforma y la versión de la app. Recibimos un aviso interno por Telegram con su identificador interno, la plataforma, la versión y el texto, <strong>sin su nombre ni su correo</strong>.</p>",
        },
        {
          title: "5. Audio y recordatorios",
          content:
            "<p>La pronunciación en inglés la genera la voz de su propio teléfono o navegador: no enviamos texto ni audio a ningún servidor. LingoVida <strong>no usa el micrófono</strong> ni su ubicación.</p><p>El recordatorio diario es una notificación local que programa su propio teléfono, y solo si usted lo activa. No usamos notificaciones push ni guardamos identificadores de su dispositivo para enviarlas.</p>",
        },
        {
          title: "6. Compras (RevenueCat, App Store y Google Play)",
          content:
            "<p>El plan Pro se compra dentro de la app a través de App Store o Google Play, y gestionamos la suscripción con <strong>RevenueCat</strong>. A RevenueCat solo le damos el identificador interno de su cuenta, nunca su nombre ni su correo. No vemos ni guardamos los datos de su tarjeta: el pago lo procesa la tienda. Guardamos los avisos de compra que nos envía RevenueCat (producto, fechas y estado de la suscripción) para mantener su plan al día y llevar la contabilidad. También puede obtener el plan Pro con un código canjeable; en ese caso guardamos qué código usó y cuándo.</p>",
        },
        {
          title: "7. Publicidad (Google AdMob)",
          content:
            "<p>Los planes Gratis y Lite pueden mostrar anuncios de <strong>Google AdMob</strong> en la app móvil (el plan Pro no tiene anuncios). AdMob puede usar el identificador publicitario de su dispositivo y datos técnicos para mostrar y medir anuncios. Donde la ley lo exige (por ejemplo, en la Unión Europea) le pedimos su consentimiento antes, y puede negarse: en ese caso los anuncios no serán personalizados. Configuramos los anuncios para que su contenido sea apto para todo público. Consulte la política de privacidad de Google para más detalles.</p>",
        },
        {
          title: "8. Errores y estadísticas técnicas",
          content:
            "<p>Para detectar y corregir fallos usamos <strong>Sentry</strong>, en la app y en el servidor. Los informes de error llevan datos técnicos (qué pantalla o petición falló, el tipo de error y el dispositivo) y <strong>no incluyen su nombre, su correo ni su dirección IP</strong>.</p><p>Nuestro servidor registra en <strong>PostHog</strong> métricas anónimas de cada petición (qué función se usó, si respondió bien y cuánto tardó, y si venía de iOS, Android o la web), sin el contenido de lo que envía y sin su IP. La app y la web no llevan herramientas de analítica ni rastreadores.</p>",
        },
        {
          title: "9. Correos",
          content:
            "<p>Solo le escribimos para lo imprescindible de su cuenta: el código para verificar su correo y el código para recuperar su contraseña. No enviamos correos publicitarios.</p>",
        },
        {
          title: "10. Lo que no hacemos",
          content:
            "<ul><li>No vendemos ni alquilamos sus datos.</li><li>No usamos inteligencia artificial con sus datos.</li><li>No accedemos a su ubicación, su micrófono, sus contactos ni sus fotos.</li></ul>",
        },
        {
          title: "11. Dónde se guardan y con quién se comparten",
          content:
            "<p>Sus datos se guardan en servidores de <strong>Render</strong> (servidor y base de datos) y la web se aloja en <strong>AWS Amplify</strong>. Además intervienen, cada uno solo con lo que necesita: <strong>Google</strong> y <strong>Apple</strong> (inicio de sesión), <strong>Resend</strong> (envío de correos), <strong>RevenueCat</strong>, App Store y Google Play (compras), <strong>Google AdMob</strong> (anuncios), <strong>Sentry</strong> (errores), <strong>PostHog</strong> (métricas anónimas del servidor) y <strong>Telegram</strong> (avisos internos de sugerencias). Estos proveedores pueden estar fuera de Colombia, principalmente en Estados Unidos; al usar LingoVida usted autoriza esa transferencia, que se hace con proveedores que aplican medidas de seguridad adecuadas.</p>",
        },
        {
          title: "12. Base legal",
          content:
            "<p>Tratamos sus datos para prestarle el servicio que pide al crear su cuenta, con su autorización (que da al registrarse y aceptar esta Política, y para la publicidad personalizada cuando la ley lo exige) y por nuestro interés legítimo en mantener la app segura y sin fallos.</p>",
        },
        {
          title: "13. Cuánto tiempo los guardamos",
          content:
            "<p>Guardamos sus datos mientras su cuenta esté activa. Las sesiones abiertas caducan a los 30 días y los códigos de verificación a los 15 minutos. Para frenar abusos, el servidor usa su dirección IP de forma temporal (unos minutos) y no la guarda en su cuenta.</p><p>Cuando elimina su cuenta, la borramos de inmediato junto con su progreso, sus preferencias y sus sugerencias. Solo conservamos los avisos de compra de RevenueCat, que no llevan su nombre ni su correo, por obligaciones contables. La copia que haya en su teléfono se borra al cerrar sesión o al desinstalar la app.</p>",
        },
        {
          title: "14. Sus derechos y cómo eliminar su cuenta",
          content:
            "<p>Conforme a la Ley 1581 de 2012 de Colombia y a las normas que le apliquen, puede conocer, actualizar, rectificar y pedir que eliminemos sus datos, y revocar su autorización. Puede corregir su nombre y sus preferencias en la app, y escribirnos a <strong>support@davidyero.com</strong> para cualquier otra petición; responderemos en los plazos que fija la ley.</p><p>Para eliminar su cuenta: abra <strong>Perfil</strong> → <strong>Eliminar mi cuenta</strong> y escriba <strong>ELIMINAR</strong> para confirmar (en la app o en la web). También puede seguir los pasos de <a href=\"https://davidyero.com/app/lingovida/delete-account\">davidyero.com/app/lingovida/delete-account</a>. Eliminar la cuenta <strong>no cancela</strong> una suscripción: cancélela también en App Store o Google Play.</p>",
        },
        {
          title: "15. Seguridad",
          content:
            "<p>Guardamos las contraseñas cifradas, las sesiones de la app en el almacén seguro de su teléfono y todas las conexiones van cifradas (HTTPS). Ningún sistema es infalible; si detecta un problema de seguridad, escríbanos a support@davidyero.com.</p>",
        },
        {
          title: "16. Edad",
          content:
            "<p>LingoVida está pensada para personas adultas. No está dirigida a menores de 13 años y no recogemos sus datos a sabiendas. Si cree que un menor nos ha dado datos, escríbanos a support@davidyero.com y los eliminaremos.</p>",
        },
        {
          title: "17. Cambios y contacto",
          content:
            "<p>Podemos actualizar esta Política; publicaremos aquí la nueva versión con su fecha. Si el cambio es importante, se lo avisaremos en la app. Para cualquier duda: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "November 28, 2026",
      sections: [
        {
          title: "1. Introduction and data controller",
          content:
            "<p>This Policy explains what data <strong>LingoVida</strong> (the iOS and Android app and its web version) handles, why, who we share it with and how you can exercise your rights.</p><p>The data controller is <strong>David Yepes</strong> (@Davidyero), an individual based in <strong>Colombia</strong>, who develops and publishes LingoVida. The contact channel, for privacy and everything else, is <strong>support@davidyero.com</strong>.</p>",
        },
        {
          title: "2. Your account",
          content:
            "<p>You need an account to use LingoVida. You can create one with email and password, or sign in with Google or with Apple (on iPhone).</p><ul><li><strong>Account data:</strong> name, username, email address and your hashed password (we never store the password as you type it). If you sign in with Google or Apple, we receive your email, your name and an identifier of your account with that service.</li><li><strong>Operational data:</strong> language, time zone, the date you accepted the terms, sign-up date, last sign-in and last activity, and the platform you signed up from (iOS, Android or web).</li><li><strong>Verification codes:</strong> to confirm your email or reset your password we send you a 6-digit code that expires after 15 minutes.</li><li><strong>Approximate country:</strong> when you create your account we infer the country you sign up from using the IP address of that connection, with a database hosted on our own server (no third party is queried). We only store the country (for example, \"Colombia\"); the IP address is not stored. It is an approximate figure used for internal statistics and never to decide prices or permissions.</li></ul>",
        },
        {
          title: "3. Your learning",
          content:
            "<p>So your lessons pick up where you left off, on any of your devices, we store on our server:</p><ul><li><strong>Your preferences:</strong> text size, audio speed, subtitles, light or dark theme, goals (travel, family, everyday life…), the English level you start with, daily minutes and the reminder time if you turn it on.</li><li><strong>Your progress:</strong> lessons started and completed, the words you review with your right and wrong answers, the days you practise and for how many minutes, and a log of your study activity (for example, \"answered an exercise\").</li></ul><p>The app also keeps a copy on your phone or browser so it works offline. We use this data only to provide the service; we do not use it for advertising.</p>",
        },
        {
          title: "4. Suggestions",
          content:
            "<p>If you send us a suggestion from the app, we store the text you write, the platform and the app version. We receive an internal Telegram alert with your internal identifier, the platform, the version and the text, <strong>without your name or email</strong>.</p>",
        },
        {
          title: "5. Audio and reminders",
          content:
            "<p>English pronunciation is produced by your own phone's or browser's voice: we do not send text or audio to any server. LingoVida <strong>does not use the microphone</strong> or your location.</p><p>The daily reminder is a local notification scheduled by your own phone, and only if you turn it on. We do not use push notifications or store device identifiers to send them.</p>",
        },
        {
          title: "6. Purchases (RevenueCat, App Store and Google Play)",
          content:
            "<p>The Pro plan is bought inside the app through the App Store or Google Play, and we manage the subscription with <strong>RevenueCat</strong>. We only give RevenueCat your account's internal identifier, never your name or email. We do not see or store your card details: the store processes the payment. We keep the purchase notices RevenueCat sends us (product, dates and subscription status) to keep your plan up to date and for accounting. You can also get the Pro plan with a redeemable code; in that case we store which code you used and when.</p>",
        },
        {
          title: "7. Advertising (Google AdMob)",
          content:
            "<p>The Free and Lite plans may show <strong>Google AdMob</strong> ads in the mobile app (the Pro plan has no ads). AdMob may use your device's advertising identifier and technical data to serve and measure ads. Where the law requires it (for example, in the European Union) we ask for your consent first, and you can refuse: ads will then not be personalised. We configure ads so their content is suitable for all audiences. See Google's privacy policy for details.</p>",
        },
        {
          title: "8. Errors and technical statistics",
          content:
            "<p>To detect and fix bugs we use <strong>Sentry</strong>, in the app and on the server. Error reports carry technical data (which screen or request failed, the error type and the device) and <strong>do not include your name, email or IP address</strong>.</p><p>Our server records anonymous metrics for each request in <strong>PostHog</strong> (which feature was used, whether it succeeded and how long it took, and whether it came from iOS, Android or the web), without the content you send and without your IP. The app and the website carry no analytics tools or trackers.</p>",
        },
        {
          title: "9. Emails",
          content:
            "<p>We only email you for what your account needs: the code to verify your email and the code to reset your password. We do not send marketing emails.</p>",
        },
        {
          title: "10. What we don't do",
          content:
            "<ul><li>We do not sell or rent your data.</li><li>We do not use artificial intelligence on your data.</li><li>We do not access your location, microphone, contacts or photos.</li></ul>",
        },
        {
          title: "11. Where it is stored and who we share it with",
          content:
            "<p>Your data is stored on <strong>Render</strong> servers (server and database) and the website is hosted on <strong>AWS Amplify</strong>. The following also take part, each only with what it needs: <strong>Google</strong> and <strong>Apple</strong> (sign-in), <strong>Resend</strong> (sending emails), <strong>RevenueCat</strong>, the App Store and Google Play (purchases), <strong>Google AdMob</strong> (ads), <strong>Sentry</strong> (errors), <strong>PostHog</strong> (anonymous server metrics) and <strong>Telegram</strong> (internal suggestion alerts). These providers may be outside Colombia, mainly in the United States; by using LingoVida you authorise that transfer, which is made to providers that apply appropriate security measures.</p>",
        },
        {
          title: "12. Legal basis",
          content:
            "<p>We process your data to provide the service you request when you create your account, with your authorisation (given when you sign up and accept this Policy, and for personalised advertising where the law requires it) and on our legitimate interest in keeping the app secure and working.</p>",
        },
        {
          title: "13. How long we keep it",
          content:
            "<p>We keep your data while your account is active. Open sessions expire after 30 days and verification codes after 15 minutes. To stop abuse, the server uses your IP address temporarily (a few minutes) and does not store it in your account.</p><p>When you delete your account, we erase it immediately together with your progress, preferences and suggestions. We only keep RevenueCat's purchase notices, which carry neither your name nor your email, for accounting obligations. The copy on your phone is removed when you sign out or uninstall the app.</p>",
        },
        {
          title: "14. Your rights and how to delete your account",
          content:
            "<p>Under Colombia's Law 1581 of 2012 and any rules that apply to you, you can access, update, correct and ask us to delete your data, and withdraw your authorisation. You can edit your name and preferences in the app, and email us at <strong>support@davidyero.com</strong> for any other request; we will reply within the legal deadlines.</p><p>To delete your account: open <strong>Profile</strong> → <strong>Delete my account</strong> and type the confirmation word shown (in the app or on the web). You can also follow the steps at <a href=\"https://davidyero.com/app/lingovida/delete-account\">davidyero.com/app/lingovida/delete-account</a>. Deleting the account <strong>does not cancel</strong> a subscription: cancel it in the App Store or Google Play too.</p>",
        },
        {
          title: "15. Security",
          content:
            "<p>We store passwords hashed, keep app sessions in your phone's secure storage and encrypt every connection (HTTPS). No system is infallible; if you spot a security problem, email us at support@davidyero.com.</p>",
        },
        {
          title: "16. Age",
          content:
            "<p>LingoVida is designed for adults. It is not directed at children under 13 and we do not knowingly collect their data. If you believe a child has given us data, email us at support@davidyero.com and we will delete it.</p>",
        },
        {
          title: "17. Changes and contact",
          content:
            "<p>We may update this Policy; we will publish the new version here with its date. If the change is significant, we will let you know in the app. For any question: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
  },
  accountDeletion: {
    es: {
      lastUpdated: "28 de noviembre de 2026",
      sections: [
        {
          title: "1. De qué aplicación hablamos",
          content:
            "<p>Esta página explica cómo eliminar su cuenta de <strong>LingoVida</strong>, la app para aprender inglés desarrollada por David Yepes (@Davidyero), y qué datos se borran.</p>",
        },
        {
          title: "2. Eliminar su cuenta desde la app o la web",
          content:
            "<p>Es la vía más rápida y el borrado es inmediato:</p><ol><li>Abra LingoVida e inicie sesión.</li><li>Vaya a <strong>Perfil</strong>.</li><li>Toque <strong>Eliminar mi cuenta</strong>.</li><li>Escriba <strong>ELIMINAR</strong> y toque <strong>Eliminar para siempre</strong>.</li></ol>",
        },
        {
          title: "3. Si no puede entrar a la app",
          content:
            "<p>Escríbanos a <strong>support@davidyero.com</strong> desde el correo de su cuenta con el asunto «Eliminar mi cuenta de LingoVida». La eliminaremos y le confirmaremos por correo.</p>",
        },
        {
          title: "4. Qué se borra y qué se conserva",
          content:
            "<p>Se borran de inmediato su cuenta (nombre, usuario, correo, contraseña y accesos con Google o Apple), sus preferencias, su progreso, sus días de práctica y sus sugerencias. Solo se conservan los avisos de compra de RevenueCat, que no llevan su nombre ni su correo, por obligaciones contables.</p>",
        },
        {
          title: "5. Su suscripción",
          content:
            "<p>Eliminar la cuenta <strong>no cancela</strong> una suscripción. Cancélela en App Store (Ajustes → su nombre → Suscripciones) o en Google Play (Pagos y suscripciones → Suscripciones).</p>",
        },
      ],
    },
    en: {
      lastUpdated: "November 28, 2026",
      sections: [
        {
          title: "1. Which app this is about",
          content:
            "<p>This page explains how to delete your <strong>LingoVida</strong> account, the English-learning app developed by David Yepes (@Davidyero), and what data is erased.</p>",
        },
        {
          title: "2. Delete your account from the app or the web",
          content:
            "<p>It is the quickest way and deletion is immediate:</p><ol><li>Open LingoVida and sign in.</li><li>Go to <strong>Profile</strong>.</li><li>Tap <strong>Delete my account</strong>.</li><li>Type the confirmation word shown and confirm.</li></ol>",
        },
        {
          title: "3. If you can't get into the app",
          content:
            "<p>Email us at <strong>support@davidyero.com</strong> from your account's email with the subject \"Delete my LingoVida account\". We will delete it and confirm by email.</p>",
        },
        {
          title: "4. What is erased and what is kept",
          content:
            "<p>Your account (name, username, email, password and Google or Apple sign-ins), your preferences, your progress, your practice days and your suggestions are erased immediately. Only RevenueCat's purchase notices, which carry neither your name nor your email, are kept for accounting obligations.</p>",
        },
        {
          title: "5. Your subscription",
          content:
            "<p>Deleting the account <strong>does not cancel</strong> a subscription. Cancel it in the App Store (Settings → your name → Subscriptions) or in Google Play (Payments & subscriptions → Subscriptions).</p>",
        },
      ],
    },
  },
};

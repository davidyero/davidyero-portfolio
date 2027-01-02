import { type App } from "../../Screens/MyAppsScreen/MyAppsScreen.types";
import { appIcon } from "./appIcon";

export const splitioApp: App = {
  id: "12",
  name: "Splitio",
  slug: "splitio",
  description:
    "Gastos compartidos por grupo: reparte cada gasto y calcula quién debe cuánto a quién, mes a mes.",
  logo: appIcon("splitio"),
  appStoreUrl: "https://apps.apple.com/us/app/splitio-shared-expenses/id6834093433",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.davidyero.splitio",
  accountDeletion: {
    es: {
      lastUpdated: "2 de enero de 2027",
      sections: [
        {
          title: "1. De qué aplicación hablamos",
          content:
            "<p>Esta página explica cómo eliminar tu cuenta de <strong>Splitio</strong>, desarrollada por David Yepes (@Davidyero), disponible en <strong>www.splitio.net</strong> y en Google Play con el identificador <code>com.davidyero.splitio</code>.</p>",
        },
        {
          title: "2. Cómo eliminar tu cuenta",
          content:
            "<p><strong>Tú mismo, al momento:</strong> en la aplicación móvil, en Perfil → Eliminar cuenta; en www.splitio.net, en Tú → Eliminar cuenta.</p><p><strong>Por correo, sin entrar en la app:</strong> escríbenos a <strong>support@davidyero.com</strong> <em>desde la misma dirección de correo con la que te registraste</em>, con el asunto <strong>Eliminar cuenta - Splitio</strong>.</p><p>Usamos esa dirección para comprobar que la cuenta es tuya. Procesamos la solicitud en un plazo máximo de <strong>30 días</strong> y te confirmamos por correo cuando esté hecha. No necesitas tener la aplicación instalada.</p><p><strong>Si tienes el plan Pro,</strong> cancela antes la suscripción en App Store o Google Play: borrar la cuenta no la cancela.</p>",
        },
        {
          title: "3. Qué datos se eliminan",
          content:
            "<p>Se borran de forma permanente de nuestros servidores:</p><ul><li>Los datos de tu cuenta: correo electrónico, nombre, nombre de usuario, color de avatar, la versión cifrada de tu contraseña y la conexión con Google o Apple, si la usabas.</li><li>Los grupos en los que eras la única persona, con todos sus ingresos, gastos, categorías y pagos.</li><li>Las invitaciones que enviaste y las que recibiste en tu correo.</li><li>Las solicitudes que nos escribiste desde la sección Solicitudes, con su mensaje.</li><li>La conexión con el bot de Telegram, si la tenías.</li><li>Las solicitudes que enviaste para entrar a un grupo.</li><li>La fecha en que viste tus notificaciones por última vez.</li><li>El identificador de notificaciones de tus dispositivos, con el que te enviamos los avisos de la app.</li></ul>",
        },
        {
          title: "4. Qué se conserva y por qué",
          content:
            "<p><strong>Los gastos e ingresos que registraste en grupos compartidos permanecen en esos grupos</strong>, porque forman parte de las cuentas de las demás personas: borrarlos les cambiaría el saldo sin que ellas puedan evitarlo.</p><p>En esos grupos apareces como <strong>Usuario eliminado</strong>, también en los pagos, en el historial de cambios y en los grupos de los que ya habías salido. Si tenías una deuda, sigue en el grupo con ese nombre y se puede saldar.</p><p>Hay dos excepciones. Si otra persona del grupo se llama igual que tú, los textos del historial que podrían referirse a cualquiera de las dos se quedan como están. Y lo que alguien haya escrito a mano, como la descripción de un gasto o el nombre de un grupo, no se modifica. Si tu nombre sigue en alguno de esos textos, escríbenos y lo revisamos.</p><p><strong>Registro interno.</strong> Si tus gastos o ingresos siguen en algún grupo, guardamos un registro sin tu nombre ni tu correo, con el identificador interno de la cuenta, la fecha de alta y el país y la plataforma desde los que te registraste.</p><p><strong>Prueba de que aceptaste los términos y la privacidad.</strong> Conservamos la fecha, la versión aceptada, el identificador interno de la cuenta, la dirección IP y el tipo de navegador o dispositivo de ese momento, para poder demostrar tu autorización.</p><p><strong>Avisos y correos de soporte.</strong> Al enviar una solicitud podemos recibir un aviso en Telegram con tu nombre y el mensaje. Ese aviso, y los correos que nos hayas escrito, no se borran solos al eliminar la cuenta: pídenoslo por correo y los borramos.</p><p><strong>Compras.</strong> Si compraste un plan, queda el registro de esas compras con el identificador interno de la cuenta, en nuestro servidor y en RevenueCat; App Store y Google Play conservan las suyas.</p><p><strong>Copias de seguridad.</strong> Nuestras copias cifradas de la base de datos pueden conservar una copia hasta <strong>30 días</strong> desde el borrado, tras los cuales se sobrescriben.</p><p><strong>Informes de errores y analítica.</strong> Los informes de errores (Sentry y Crashlytics) y los datos de Google Analytics no llevan tu nombre ni tu correo y no están ligados a tu cuenta, así que no podemos borrarlos individualmente: los conservan esos servicios durante sus plazos de retención habituales. Los datos de uso del servidor en PostHog llevan solo el identificador interno de la cuenta.</p>",
        },
        {
          title: "5. Si prefieres borrar solo una parte",
          content:
            "<p>No hace falta eliminar la cuenta para borrar datos concretos: desde la aplicación puedes borrar gastos, categorías y grupos, o salir de un grupo cuando quieras.</p>",
        },
        {
          title: "6. Contacto",
          content:
            "<p>Cualquier duda sobre la eliminación de tu cuenta o de tus datos: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "January 2, 2027",
      sections: [
        {
          title: "1. Which app this is about",
          content:
            "<p>This page explains how to delete your <strong>Splitio</strong> account. Splitio is developed by David Yepes (@Davidyero) and is available at <strong>www.splitio.net</strong> and on Google Play under the identifier <code>com.davidyero.splitio</code>.</p>",
        },
        {
          title: "2. How to delete your account",
          content:
            "<p><strong>Yourself, right away:</strong> in the mobile app, under Profile → Delete account; at www.splitio.net, under You → Delete account.</p><p><strong>By email, without opening the app:</strong> write to <strong>support@davidyero.com</strong> <em>from the same email address you registered with</em>, using the subject <strong>Delete account - Splitio</strong>.</p><p>We use that address to verify the account is yours. We process the request within <strong>30 days</strong> at most and confirm by email once it is done. You do not need to have the app installed.</p><p><strong>If you have the Pro plan,</strong> cancel the subscription in the App Store or Google Play first: deleting the account does not cancel it.</p>",
        },
        {
          title: "3. What gets deleted",
          content:
            "<p>The following is permanently removed from our servers:</p><ul><li>Your account details: email address, name, username, avatar colour, the encrypted version of your password and the connection with Google or Apple, if you used it.</li><li>Groups where you were the only member, including every income, expense, category and payment in them.</li><li>The invitations you sent and the ones you received at your email address.</li><li>The requests you sent us from the Requests section, including their message.</li><li>The connection with the Telegram bot, if you had one.</li><li>The requests you sent to join a group.</li><li>The date you last viewed your notifications.</li><li>The notification identifier of your devices, used to send you the app's alerts.</li></ul>",
        },
        {
          title: "4. What is kept and why",
          content:
            "<p><strong>Expenses and incomes you recorded in shared groups stay in those groups</strong>, because they are part of other people's accounts: deleting them would change their balances with no say from them.</p><p>In those groups you appear as <strong>Deleted user</strong> (stored as “Usuario eliminado”), including in payments, in the change history and in groups you had already left. If you had a debt, it stays in the group under that name and can still be settled.</p><p>There are two exceptions. If someone else in the group has the same name as you, history entries that could refer to either of you are left as they are. And anything typed by hand, such as an expense description or a group name, is not changed. If your name is still in any of those texts, write to us and we will review it.</p><p><strong>Internal record.</strong> If your expenses or incomes remain in any group, we keep a record without your name or email, with the account's internal identifier, the sign-up date and the country and platform you signed up from.</p><p><strong>Proof that you accepted the terms and the privacy policy.</strong> We keep the date, the accepted version, the account's internal identifier, and the IP address and browser or device type at that moment, so we can prove your authorisation.</p><p><strong>Support alerts and emails.</strong> When you send a request we may receive a Telegram alert with your name and the message. That alert, and any emails you wrote to us, are not erased automatically when you delete the account: ask us by email and we will delete them.</p><p><strong>Purchases.</strong> If you bought a plan, the record of those purchases remains with the account's internal identifier, on our server and at RevenueCat; the App Store and Google Play keep their own.</p><p><strong>Backups.</strong> Our encrypted database backups may keep a copy for up to <strong>30 days</strong> after deletion, after which they are overwritten.</p><p><strong>Error reports and analytics.</strong> Error reports (Sentry and Crashlytics) and Google Analytics data do not carry your name or email and are not linked to your account, so we cannot delete them individually: those services keep them for their usual retention periods. The server usage data in PostHog only carries the internal account identifier.</p>",
        },
        {
          title: "5. If you only want part of it gone",
          content:
            "<p>You do not need to delete your account to remove specific data: from the app you can delete expenses, categories and groups, or leave a group whenever you want.</p>",
        },
        {
          title: "6. Contact",
          content:
            "<p>Any question about deleting your account or your data: <strong>support@davidyero.com</strong>.</p>",
        },
      ],
    },
  },
  termsAndConditions: {
    es: {
      lastUpdated: "28 de diciembre de 2026",
      sections: [
        {
          title: "1. Qué es y qué no es Splitio",
          content:
            "<p>Splitio lleva la cuenta de los gastos compartidos de un grupo y calcula quién le debe cuánto a quién. Es una herramienta de cálculo: <strong>no mueve dinero, no procesa pagos entre personas y no es asesoría financiera ni contable</strong>. Marcar una deuda como pagada solo actualiza el registro del grupo.</p>",
        },
        {
          title: "2. Aceptación",
          content:
            "<p>Estos términos regulan el uso de Splitio, tanto en www.splitio.net como en su aplicación móvil. Al crear una cuenta, los aceptas.</p>",
        },
        {
          title: "3. Tu cuenta",
          content:
            "<p>Los datos que registras deben ser reales y eres responsable de tu contraseña y de todo lo que se haga desde tu cuenta. Avísanos a support@davidyero.com si detectas un uso no autorizado.</p>",
        },
        {
          title: "4. Uso correcto",
          content:
            "<p>Usa Splitio solo para llevar gastos propios o de tu grupo. Está prohibido:</p><ul><li>Invitar a personas sin su consentimiento</li><li>Registrar contenido ofensivo o ilegal</li><li>Intentar acceder a datos de otras cuentas</li><li>Interferir con el funcionamiento del servicio</li></ul>",
        },
        {
          title: "5. Tu contenido",
          content:
            "<p>Los datos que registras siguen siendo tuyos. Nos das permiso únicamente para almacenarlos y mostrarlos a los miembros del grupo, que es lo necesario para prestar el servicio.</p>",
        },
        {
          title: "6. Planes y publicidad",
          content:
            "<p>El plan gratuito permite 3 grupos en total (creados o a los que te unes), 2 monedas por grupo contando la principal y 5 gastos nuevos al día, sumando la web, la app y Telegram. En la aplicación móvil muestra anuncios y permite ver un anuncio con recompensa para registrar un gasto más (hasta 5 al día). Los planes ampliados quitan esos límites y la publicidad. Si en el futuro se cobran, se avisará antes y ningún cambio se aplicará a lo ya pagado.</p>",
        },
        {
          title: "7. Disponibilidad y responsabilidad",
          content:
            "<p>El servicio se ofrece “tal cual”, sin garantía de estar siempre disponible ni libre de errores. No respondemos por decisiones de dinero tomadas a partir de los cálculos de la app: revisa siempre las cifras con tu grupo.</p>",
        },
        {
          title: "8. Suspensión y cierre",
          content:
            "<p>Puedes dejar de usar Splitio cuando quieras y pedir el borrado de tu cuenta escribiendo a support@davidyero.com. Podemos suspender cuentas que incumplan estos términos o que pongan en riesgo el servicio o a otras personas.</p>",
        },
        {
          title: "9. Ley aplicable",
          content:
            "<p>Estos términos se rigen por la ley colombiana. Antes de cualquier reclamación formal, escríbenos a support@davidyero.com.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 28, 2026",
      sections: [
        {
          title: "1. What Splitio is and is not",
          content:
            "<p>Splitio keeps track of a group's shared expenses and works out who owes what to whom. It is a calculation tool: <strong>it does not move money, does not process payments between people and is not financial or accounting advice</strong>. Marking a debt as paid only updates the group's record.</p>",
        },
        {
          title: "2. Acceptance",
          content:
            "<p>These terms govern the use of Splitio, both at www.splitio.net and in its mobile app. By creating an account, you accept them.</p>",
        },
        {
          title: "3. Your account",
          content:
            "<p>The details you register must be real, and you are responsible for your password and for everything done from your account. Tell us at support@davidyero.com if you notice unauthorised use.</p>",
        },
        {
          title: "4. Acceptable use",
          content:
            "<p>Use Splitio only to track your own or your group's expenses. You may not:</p><ul><li>Invite people without their consent</li><li>Record offensive or unlawful content</li><li>Try to reach other accounts' data</li><li>Interfere with the service</li></ul>",
        },
        {
          title: "5. Your content",
          content:
            "<p>The data you record stays yours. You give us permission only to store it and show it to the members of the group, which is what the service needs to work.</p>",
        },
        {
          title: "6. Plans and advertising",
          content:
            "<p>The free plan allows 3 groups in total (created or joined), 2 currencies per group including the main one, and 5 new expenses a day, counting the web, the app and Telegram. In the mobile app it shows ads and lets you watch a rewarded ad to log one more expense (up to 5 a day). Paid plans remove those limits and the advertising. If they ever start being charged, you will be told beforehand and no change will apply to what you already paid.</p>",
        },
        {
          title: "7. Availability and liability",
          content:
            "<p>The service is provided “as is”, with no guarantee of being always available or free of errors. We are not liable for money decisions made from the app's calculations: always check the figures with your group.</p>",
        },
        {
          title: "8. Suspension and closing",
          content:
            "<p>You can stop using Splitio whenever you want and request deletion of your account at support@davidyero.com. We may suspend accounts that break these terms or that put the service or other people at risk.</p>",
        },
        {
          title: "9. Governing law",
          content:
            "<p>These terms are governed by Colombian law. Before any formal claim, write to support@davidyero.com.</p>",
        },
      ],
    },
  },
  privacyPolicy: {
    es: {
      lastUpdated: "2 de enero de 2027",
      sections: [
        {
          title: "1. Responsable",
          content:
            "<p>Splitio es una aplicación para repartir gastos entre personas de un mismo grupo. Esta política explica qué datos guardamos, para qué los usamos y con quién se comparten. El responsable es David Yepes (@Davidyero); puedes escribir a support@davidyero.com para cualquier asunto de privacidad.</p>",
        },
        {
          title: "2. Qué datos guardamos",
          content:
            "<p>De tu cuenta: nombre, correo electrónico, color de avatar y, si usas una, tu contraseña cifrada (nunca se guarda tal cual la escribes). Si entras con Google o Apple, recibimos de ese proveedor tu correo (con Apple puede ser uno privado de reenvío), tu nombre si lo comparte y el identificador de esa cuenta, que guardamos para reconocerte la próxima vez; nunca recibimos tu contraseña de Google o Apple. Al crear la cuenta deducimos también el país aproximado desde el que te registras a partir de la IP de esa conexión, con una base de datos de nuestro propio servidor (sin consultar a terceros): de esa consulta solo guardamos el país. Es orientativo, para estadísticas internas, y nunca se usa para decidir precios ni permisos. Además, como prueba de que aceptaste los términos y esta política, guardamos la fecha, la versión aceptada, la dirección IP y el tipo de navegador o dispositivo de ese momento.</p><p>De lo que registras: grupos (nombre, icono, color y moneda), miembros, ingresos del mes, gastos (descripción, monto, fecha, categoría, quién pagó y entre quiénes se reparte), pagos de deuda e invitaciones enviadas. También las solicitudes para entrar a un grupo con su código: quién la envió, a qué grupo, cuándo y si se aprobó. Y la fecha y hora en que viste tus notificaciones por última vez, para marcar las nuevas; las notificaciones salen del historial de tus grupos de los últimos 60 días y no guardan una copia aparte.</p><p>De tus solicitudes: el tipo y el mensaje que envías desde la sección Solicitudes, para poder responderte. Podemos recibir un aviso en Telegram con tu nombre y el mensaje.</p><p>Técnicos: registros del servidor con la fecha y el tipo de petición, necesarios para operar y detectar abusos. Cuando algo falla enviamos un informe del error (qué falló, la versión y el tipo de dispositivo o navegador, sin tu nombre ni tu correo) a Sentry desde la web y a Firebase Crashlytics desde la app móvil. Para saber qué partes se usan, Google Analytics registra las pantallas que visitas, el tipo de dispositivo o navegador y el país aproximado: tanto en la web como en la app móvil, solo si aceptas el aviso de analítica, y en la app sin identificadores publicitarios. Nunca le enviamos tu nombre, tu correo ni tu identificador de cuenta. Aparte, nuestro servidor registra en PostHog qué funciones del servicio usa cada cuenta (tipo de petición, resultado, duración y si viene de la web, de iPhone o de Android) con el identificador interno de la cuenta, sin tu nombre, tu correo, tu dirección IP ni el contenido de lo que registras. Si activas las notificaciones en la app, guardamos el identificador de notificaciones de tu dispositivo para poder enviártelas.</p>",
        },
        {
          title: "3. Para qué los usamos",
          content:
            "<p>Para prestar el servicio: crear tu cuenta, calcular los saldos del grupo, enviar las invitaciones, las notificaciones y los correos de recuperación de contraseña, y atender tus solicitudes. Además, para mejorarlo: estadísticas internas (por ejemplo, cuántas cuentas se crean en cada país o qué pantallas se usan) y la corrección de errores. No vendemos tus datos ni los usamos para perfilarte.</p>",
        },
        {
          title: "4. Quién ve tu información",
          content:
            "<p>Los miembros de un grupo ven tu nombre, tu avatar y todo lo que registras en ese grupo: tus ingresos del mes, los gastos que pagas y los saldos. Comparte un grupo solo con personas de confianza. Si pides entrar a un grupo con su código, quien lo creó y sus administradores ven tu nombre y tu nombre de usuario para decidir si te aprueban. Quien tenga el código ve el nombre del grupo.</p><p>Proveedores que hacen funcionar el servicio: Render (servidores y base de datos), AWS Amplify (alojamiento de la web), Resend (envío de correos), PostHog (uso del servicio, con servidores en Estados Unidos), Iconify (iconos de la interfaz: al cargar la web recibe tu dirección IP y los nombres de los iconos que se muestran), Sentry (informes de errores de la web), Apple (inicio de sesión, si entras con tu cuenta de Apple) y Google, con el inicio de sesión (si entras con tu cuenta de Google), Firebase Crashlytics (informes de errores de la app), Firebase Cloud Messaging (notificaciones) y Google Analytics (uso agregado, si lo aceptas). Las compras de la app las cobran App Store y Google Play, y RevenueCat gestiona las suscripciones: recibe el identificador de tu cuenta, datos técnicos del dispositivo y las compras que hagas, nunca los de tu tarjeta. Si conectas el bot de Telegram, guardamos tu identificador de Telegram y Telegram procesa los mensajes que le envías al bot; puedes desconectarlo cuando quieras. Cada uno trata los datos solo para esa función.</p>",
        },
        {
          title: "5. Publicidad en la aplicación móvil",
          content:
            "<p>La web no tiene publicidad. La aplicación móvil muestra anuncios de Google AdMob en su plan gratuito. Los que pedimos son siempre no personalizados: no se eligen según tu actividad. Antes de activarlos te pedimos tu consentimiento cuando la ley lo exige. Google recibe tu dirección IP y datos e identificadores de tu dispositivo para mostrarlos, limitar cuántas veces se repiten y evitar fraudes, según su propia política de privacidad.</p>",
        },
        {
          title: "6. Datos guardados en tu dispositivo",
          content:
            "<p>Guardamos en tu navegador o teléfono tu sesión, el idioma, el tema claro u oscuro, el último grupo que abriste, tu respuesta al aviso de analítica y una copia de lo último que viste de tus grupos (saldos, gastos, pagos e ingresos, con el nombre y el correo de sus miembros) para enseñártelo sin conexión, que se borra al cerrar sesión. Son datos propios y necesarios para que la app funcione. En la web no hay publicidad. Google Analytics solo recoge datos, y en la web solo deja sus cookies, si aceptas el aviso; puedes rechazarlo o retirar tu permiso cuando quieras, en Tú → Analítica de uso o con el interruptor al final de la política de privacidad dentro de Splitio.</p>",
        },
        {
          title: "7. Cuánto tiempo los conservamos",
          content:
            "<p>Mientras tengas la cuenta activa. Si sales de un grupo, los gastos que registraste permanecen en él con tu nombre, porque forman parte de las cuentas de las demás personas. Si borras la cuenta, tu nombre se sustituye por &quot;Usuario eliminado&quot; y solo conservamos lo que se detalla en la página <a href='/app/splitio/delete-account'>Eliminar cuenta</a>, como la prueba de que aceptaste los términos y esta política.</p>",
        },
        {
          title: "8. Tus derechos y cómo borrar tu cuenta",
          content:
            "<p>Puedes borrar tu cuenta tú mismo en la app móvil (Perfil → Eliminar cuenta) o en la web (Tú → Eliminar cuenta): se borran los datos de tu cuenta y las solicitudes que nos enviaste, y sales de tus grupos. Lo que compartiste en un grupo (gastos, ingresos, pagos e historial) queda para los demás miembros a nombre de &quot;Usuario eliminado&quot;. Las excepciones están en la página <a href='/app/splitio/delete-account'>Eliminar cuenta</a>. También puedes pedir acceso, corrección o eliminación de tus datos escribiendo a support@davidyero.com desde el correo de tu cuenta, y te confirmamos cuando esté hecho.</p>",
        },
        {
          title: "9. Menores de edad",
          content:
            "<p>Splitio no está dirigido a menores de 14 años y no recogemos datos de forma consciente de ellos.</p>",
        },
        {
          title: "10. Cambios en esta política",
          content:
            "<p>Si cambia algo relevante, actualizamos esta página y su fecha. El uso de la app después de un cambio significa que aceptas la versión vigente.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "January 2, 2027",
      sections: [
        {
          title: "1. Controller",
          content:
            "<p>Splitio is an app for splitting expenses among the people in a group. This policy explains what data we store, what we use it for and who it is shared with. The controller is David Yepes (@Davidyero); write to support@davidyero.com for anything privacy related.</p>",
        },
        {
          title: "2. What we store",
          content:
            "<p>About your account: name, email address, avatar colour and, if you use one, your encrypted password (it is never stored as you typed it). If you sign in with Google or Apple, we receive from that provider your email address (with Apple it may be a private relay address), your name if it is shared and the identifier of that account, which we store to recognise you next time; we never receive your Google or Apple password. When you create your account we also infer the approximate country you sign up from using the IP address of that connection, with a database on our own server (no third party is queried): from that lookup we only store the country. It is approximate, used for internal statistics, and never to decide prices or permissions. In addition, as proof that you accepted the terms and this policy, we store the date, the accepted version, and the IP address and browser or device type at that moment.</p><p>About what you record: groups (name, icon, colour and currency), members, monthly incomes, expenses (description, amount, date, category, who paid and how it is split), debt payments and invitations sent. Also requests to join a group with its code: who sent it, to which group, when and whether it was approved. And the date and time you last viewed your notifications, to mark the new ones; notifications come from the last 60 days of your groups’ history and are not stored as a separate copy.</p><p>About your requests: the type and message you send from the Requests section, so we can reply. We may receive a Telegram alert with your name and the message.</p><p>Technical data: server logs with the date and type of request, needed to run the service and detect abuse. When something fails we send an error report (what failed, the version and the device or browser type, without your name or email) to Sentry from the website and to Firebase Crashlytics from the mobile app. To learn which parts are used, Google Analytics records the screens you visit, the device or browser type and the approximate country: on both the website and the mobile app, only if you accept the analytics notice, and in the app without advertising identifiers. We never send it your name, email or account identifier. Separately, our server records in PostHog which service features each account uses (type of request, result, duration and whether it comes from the web, iPhone or Android) with the account’s internal identifier, without your name, your email, your IP address or the content of what you record. If you turn on notifications in the app, we store your device’s notification identifier so we can send them.</p>",
        },
        {
          title: "3. What we use it for",
          content:
            "<p>To run the service: create your account, calculate group balances, send invitations, notifications and password-reset emails, and answer your requests. Also to improve it: internal statistics (for example, how many accounts are created in each country or which screens are used) and fixing errors. We do not sell your data and we do not profile you.</p>",
        },
        {
          title: "4. Who sees your information",
          content:
            "<p>The members of a group see your name, your avatar and everything you record in that group: your monthly income, the expenses you pay and the balances. Only share a group with people you trust. If you ask to join a group with its code, the person who created it and its admins see your name and username to decide whether to approve you. Anyone with the code can see the group’s name.</p><p>Providers that keep the service running: Render (servers and database), AWS Amplify (web hosting), Resend (email delivery), PostHog (service usage, with servers in the United States), Iconify (interface icons: when the website loads it receives your IP address and the names of the icons shown), Sentry (website error reports), Apple (sign-in, if you use your Apple account) and Google, with sign-in (if you use your Google account), Firebase Crashlytics (app error reports), Firebase Cloud Messaging (notifications) and Google Analytics (aggregated usage, if you accept it). Purchases in the app are charged by the App Store and Google Play, and RevenueCat manages the subscriptions: it receives your account identifier, technical device data and the purchases you make, never your card details. If you connect the Telegram bot, we store your Telegram identifier and Telegram processes the messages you send to the bot; you can disconnect it at any time. Each one handles the data only for that purpose.</p>",
        },
        {
          title: "5. Advertising in the mobile app",
          content:
            "<p>The website has no advertising. The mobile app shows Google AdMob ads on its free plan. The ads we request are always non-personalised: they are not chosen from your activity. We ask for your consent before enabling them where the law requires it. Google receives your IP address and device data and identifiers to show them, limit how often they repeat and prevent fraud, under its own privacy policy.</p>",
        },
        {
          title: "6. Data stored on your device",
          content:
            "<p>In your browser or phone we store your session, language, light or dark theme, the last group you opened, your answer to the analytics notice and a copy of what you last saw of your groups (balances, expenses, payments and income, with the name and email of their members) so we can show it offline, which is erased when you sign out. They are our own data and necessary for the app to work. The website has no advertising. Google Analytics only collects data, and on the website only sets its cookies, if you accept the notice; you can decline it or withdraw your permission at any time in You → Usage analytics or with the switch at the bottom of the privacy policy inside Splitio.</p>",
        },
        {
          title: "7. How long we keep it",
          content:
            "<p>For as long as your account is active. If you leave a group, the expenses you recorded stay there under your name, because they are part of other people’s accounts. If you delete your account, your name is replaced with &quot;Deleted user&quot; and we only keep what is listed on the <a href='/app/splitio/delete-account'>Delete account</a> page, such as the proof that you accepted the terms and this policy.</p>",
        },
        {
          title: "8. Your rights and how to delete your account",
          content:
            "<p>You can delete your account yourself in the mobile app (Profile → Delete account) or on the web (You → Delete account): your account details and the requests you sent us are erased, and you leave your groups. What you shared in a group (expenses, incomes, payments and history) stays for the other members under &quot;Deleted user&quot;. The exceptions are listed on the <a href='/app/splitio/delete-account'>Delete account</a> page. You can also request access, correction or deletion of your data by writing to support@davidyero.com from your account’s email address, and we confirm once it is done.</p>",
        },
        {
          title: "9. Minors",
          content:
            "<p>Splitio is not aimed at children under 14 and we do not knowingly collect their data.</p>",
        },
        {
          title: "10. Changes to this policy",
          content:
            "<p>If something relevant changes, we update this page and its date. Using the app after a change means you accept the current version.</p>",
        },
      ],
    },
  },
};

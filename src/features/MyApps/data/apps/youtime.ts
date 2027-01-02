import { type App } from "../../Screens/MyAppsScreen/MyAppsScreen.types";
import { appIcon } from "./appIcon";

export const youtimeApp: App = {
  id: "2",
  name: "YouTime",
  slug: "youtime",
  description:
    'YouTime te permite compartir un video de YouTube comenzando exactamente en el segundo que tú eliges. Olvídate de decir "avanza al 2:15": pega el enlace, selecciona el tiempo y comparte un enlace limpio con inicio preciso.',
  logo: appIcon("youtime"),
  iconBgColor: "#a5b4fc",
  appStoreUrl: "https://apps.apple.com/us/app/youtime-video-moments/id6754182171",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.youtime",
  termsAndConditions: {
    es: {
      lastUpdated: "18 de diciembre de 2026",
      sections: [
        {
          title: "1. Aceptación de los Términos",
          content:
            '<p>Al usar YouTime ("la Aplicación"), aceptas estos Términos y Condiciones. Si no estás de acuerdo, no uses la Aplicación.</p>',
        },
        {
          title: "2. Uso del Servicio",
          content:
            "<p>YouTime te permite compartir enlaces de YouTube con timestamps personalizados. Te comprometes a:</p><ul><li>Usar la Aplicación únicamente para compartir contenido de YouTube de forma legítima</li><li>No intentar modificar o alterar el funcionamiento de la Aplicación</li><li>Respetar los derechos de autor del contenido compartido</li></ul>",
        },
        {
          title: "3. Privacidad",
          content:
            "<p>YouTime no recopila datos de cuenta ni de contacto. Los identificadores de publicidad y de compra los tratan AdMob y RevenueCat (ver secciones 3 bis y 3 ter de la Política de Privacidad). Los enlaces que generas son procesados localmente en tu dispositivo. Más detalles en la Política de Privacidad.</p>",
        },
        {
          title: "3 bis. YouTime Pro",
          content:
            "<p>YouTime ofrece funciones opcionales de pago (YouTime Pro), como clips y capítulos o compartir carpetas por enlace. Pro es una suscripción mensual o anual cuyo precio y moneda se muestran en la tienda antes de comprar. La compra la cobra Apple App Store o Google Play y se renueva automáticamente salvo que la canceles al menos 24 horas antes de que termine el periodo en curso, desde los ajustes de suscripciones de tu cuenta de la tienda. Los reembolsos los gestiona la tienda según sus políticas. Puedes restaurar tus compras desde Ajustes.</p>",
        },
        {
          title: "4. Propiedad Intelectual",
          content:
            "<p>Todos los derechos sobre la Aplicación son propiedad de YouTime. No puedes copiar, modificar o distribuir la Aplicación sin permiso.</p>",
        },
        {
          title: "5. Limitación de Responsabilidad",
          content:
            '<p>La Aplicación se proporciona "tal cual" sin garantías. No nos hacemos responsables de problemas técnicos o errores en los enlaces generados.</p>',
        },
        {
          title: "6. Contacto",
          content:
            "<p>Para preguntas o comentarios, contáctanos en: support@davidyero.com</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 18, 2026",
      sections: [
        {
          title: "1. Acceptance of Terms",
          content:
            '<p>By using YouTime ("the Application"), you agree to these Terms and Conditions. If you do not agree, do not use the Application.</p>',
        },
        {
          title: "2. Use of Service",
          content:
            "<p>YouTime allows you to share YouTube links with custom timestamps. You agree to:</p><ul><li>Use the Application only to share YouTube content legitimately</li><li>Not attempt to modify or alter the Application's functionality</li><li>Respect the copyright of shared content</li></ul>",
        },
        {
          title: "3. Privacy",
          content:
            "<p>YouTime does not collect account or contact data. Advertising and purchase identifiers are processed by AdMob and RevenueCat (see sections 3 bis and 3 ter of the Privacy Policy). The links you generate are processed locally on your device. See the Privacy Policy for details.</p>",
        },
        {
          title: "3 bis. YouTime Pro",
          content:
            "<p>YouTime offers optional paid features (YouTime Pro), such as clips and chapters or sharing folders by link. Pro is a monthly or yearly subscription whose price and currency are shown in the store before you buy. Payment is charged by the Apple App Store or Google Play and renews automatically unless you cancel at least 24 hours before the end of the current period, from your store account's subscription settings. Refunds are handled by the store under its policies. You can restore purchases from Settings.</p>",
        },
        {
          title: "4. Intellectual Property",
          content:
            "<p>All rights to the Application are owned by YouTime. You may not copy, modify, or distribute the Application without permission.</p>",
        },
        {
          title: "5. Limitation of Liability",
          content:
            '<p>The Application is provided "as is" without warranties. We are not responsible for technical issues or errors in generated links.</p>',
        },
        {
          title: "6. Contact",
          content:
            "<p>For questions or comments, contact us at: support@davidyero.com</p>",
        },
      ],
    },
  },
  privacyPolicy: {
    es: {
      lastUpdated: "24 de diciembre de 2026",
      sections: [
        {
          title: "1. Introducción",
          content:
            "<p>Esta Política de Privacidad describe cómo YouTime maneja la información cuando usas la Aplicación. Tu privacidad es importante para nosotros.</p>",
        },
        {
          title: "2. Información que NO Recopilamos",
          content:
            "<p>YouTime no requiere registro ni cuenta. No recopilamos ni almacenamos datos de cuenta ni de contacto como nombre, correo electrónico o dirección, y no pedimos permiso para acceder a la ubicación de tu dispositivo.</p><p>Los servicios de terceros que incluye la Aplicación sí tratan algunos datos: RevenueCat, los de tus compras (sección 3 bis); Google AdMob, tu ubicación aproximada, interacciones, diagnóstico e identificadores (sección 3 ter); y YouTube, los de los videos que cargas (sección 5).</p>",
        },
        {
          title: "3. Procesamiento Local",
          content:
            "<p>Los enlaces de YouTube y los timestamps que introduces se procesan localmente en tu dispositivo para generar la URL final. Esta información no se transmite a nuestros servidores. Si compartes una carpeta por enlace, su contenido (nombre, videos, momentos y, si lo eliges, notas) viaja dentro del propio enlace, sin subirse a ningún servidor nuestro; lo verá quien reciba ese enlace, así que compártelo solo con quien quieras.</p>",
        },
        {
          title: "3 bis. Compras de YouTime Pro",
          content:
            "<p>Las suscripciones Pro se compran a través de Apple App Store o Google Play y se gestionan con RevenueCat, que recibe un identificador anónimo de la app y el estado de tus compras para activar Pro y restaurarlo. No vemos tus datos de pago: los procesa la tienda. Consulta las políticas de privacidad de Apple, Google y RevenueCat.</p>",
        },
        {
          title: "3 ter. Anuncios",
          content:
            "<p>En el plan gratuito la Aplicación muestra anuncios de Google AdMob, que recoge y comparte de forma automática estos datos para publicidad, analítica y prevención del fraude:</p><ul><li><strong>Ubicación aproximada:</strong> la estima a partir de la dirección IP de tu conexión. No es tu posición exacta.</li><li><strong>Interacciones:</strong> por ejemplo, abrir la Aplicación, tocar un anuncio o ver un video, y qué anuncios has visto.</li><li><strong>Diagnóstico y rendimiento:</strong> registros de fallos y datos técnicos, como el tiempo de arranque, los bloqueos o el consumo de energía.</li><li><strong>Identificadores del dispositivo:</strong> el identificador de publicidad, según tus ajustes y el consentimiento que indiques, y otros identificadores del dispositivo o de la instalación.</li></ul><p>Puedes restablecer o eliminar el identificador de publicidad en los ajustes de tu dispositivo. En iPhone y iPad los anuncios que pedimos son siempre no personalizados. Pro elimina los anuncios, aunque el componente de AdMob sigue formando parte de la Aplicación y puede recoger datos técnicos al abrirla.</p>",
        },
        {
          title: "4. Datos del Dispositivo y Permisos",
          content:
            "<p>La Aplicación puede solicitar permisos básicos del sistema (como acceso al portapapeles para copiar enlaces). Estos permisos se usan únicamente para la funcionalidad correspondiente y no implican recopilación de datos personales.</p>",
        },
        {
          title: "5. Servicios de Terceros",
          content:
            "<p>Los enlaces que generas apuntan a YouTube (operado por Google). Además, la Aplicación carga desde YouTube el reproductor, el título, las miniaturas y los capítulos de los videos que añades, de modo que YouTube recibe tu dirección IP y qué video se carga. YouTube tiene su propia política de privacidad. Te recomendamos consultarla para entender cómo trata tus datos cuando reproduces el video.</p>",
        },
        {
          title: "6. Menores",
          content:
            "<p>La Aplicación no está dirigida a menores de 13 años y no recopilamos a sabiendas datos de menores. Si crees que un menor a tu cargo nos ha facilitado datos, escríbenos a support@davidyero.com y los eliminaremos.</p>",
        },
        {
          title: "7. Cambios y Contacto",
          content:
            "<p>Podemos actualizar esta Política. Cualquier cambio se publicará en la Aplicación. Para preguntas, contáctanos en: support@davidyero.com</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 24, 2026",
      sections: [
        {
          title: "1. Introduction",
          content:
            "<p>This Privacy Policy describes how YouTime handles information when you use the Application. Your privacy is important to us.</p>",
        },
        {
          title: "2. Information We Do NOT Collect",
          content:
            "<p>YouTime does not require registration or an account. We do not collect or store account or contact data such as name, email, or address, and we do not ask for permission to access your device's location.</p><p>The third-party services included in the Application do process some data: RevenueCat, your purchase data (section 3 bis); Google AdMob, your approximate location, interactions, diagnostics and identifiers (section 3 ter); and YouTube, data about the videos you load (section 5).</p>",
        },
        {
          title: "3. Local Processing",
          content:
            "<p>The YouTube links and timestamps you enter are processed locally on your device to generate the final URL. This information is not transmitted to our servers. If you share a folder by link, its contents (name, videos, moments and, if you choose, notes) travel inside the link itself and are not uploaded to any server of ours; whoever receives the link can see them, so share it only with people you trust.</p>",
        },
        {
          title: "3 bis. YouTime Pro Purchases",
          content:
            "<p>Pro subscriptions are bought through the Apple App Store or Google Play and managed with RevenueCat, which receives an anonymous app identifier and your purchase status to unlock and restore Pro. We do not see your payment details: the store processes them. See the privacy policies of Apple, Google and RevenueCat.</p>",
        },
        {
          title: "3 ter. Ads",
          content:
            "<p>On the free plan the Application shows Google AdMob ads, and AdMob automatically collects and shares this data for advertising, analytics and fraud prevention:</p><ul><li><strong>Approximate location:</strong> estimated from the IP address of your connection. It is not your exact position.</li><li><strong>Interactions:</strong> for example, opening the Application, tapping an ad or watching a video, and which ads you have seen.</li><li><strong>Diagnostics and performance:</strong> crash logs and technical data such as launch time, hangs or energy usage.</li><li><strong>Device identifiers:</strong> the advertising identifier, according to your settings and the consent you give, and other device or installation identifiers.</li></ul><p>You can reset or delete the advertising identifier in your device settings. On iPhone and iPad the ads we request are always non-personalized. Pro removes ads, although the AdMob component remains part of the Application and may collect technical data when you open it.</p>",
        },
        {
          title: "4. Device Data and Permissions",
          content:
            "<p>The Application may request basic system permissions (such as clipboard access to copy links). These permissions are used solely for the corresponding feature and do not involve personal data collection.</p>",
        },
        {
          title: "5. Third-Party Services",
          content:
            "<p>The links you generate point to YouTube (operated by Google). In addition, the Application loads the player, title, thumbnails and chapters of the videos you add from YouTube, so YouTube receives your IP address and which video is loaded. YouTube has its own privacy policy. We recommend reviewing it to understand how Google handles your data when you play the video.</p>",
        },
        {
          title: "6. Children",
          content:
            "<p>The App is not directed to children under 13 and we do not knowingly collect data from children. If you believe a child in your care has given us data, email support@davidyero.com and we will delete it.</p>",
        },
        {
          title: "7. Changes and Contact",
          content:
            "<p>We may update this Policy. Any changes will be published in the Application. For questions, contact us at: support@davidyero.com</p>",
        },
      ],
    },
  },
};

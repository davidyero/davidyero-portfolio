import { type App } from "../../Screens/MyAppsScreen/MyAppsScreen.types";
import { appIcon } from "./appIcon";

export const myLinkHubApp: App = {
  id: "11",
  name: "My Link Hub",
  slug: "my-link-hub",
  description: "Tu portafolio profesional y todos tus enlaces en un solo link.",
  logo: appIcon("my-link-hub"),
  accountDeletion: {
    es: {
      lastUpdated: "11 de Diciembre, 2026",
      sections: [
        {
          title: "1. De qué aplicación hablamos",
          content:
            "<p>Esta página explica cómo eliminar tu cuenta de <strong>My Link Hub</strong> (LinkUp), desarrollada por David Yepes (@Davidyero) y disponible en <strong>www.my-link-hub.com</strong>.</p>",
        },
        {
          title: "2. Borra tu cuenta desde la aplicación",
          content:
            "<p>Es la vía más rápida y el borrado es inmediato:</p><ol><li>Entra en My Link Hub con tu cuenta.</li><li>Abre <strong>Configuración</strong> en el menú lateral.</li><li>Baja hasta la <strong>Zona de peligro</strong>.</li><li>Escribe <strong>ELIMINAR</strong> para confirmar (<strong>DELETE</strong> si la aplicación está en inglés).</li><li>Pulsa <strong>Borrar mi cuenta</strong>.</li></ol><p>Tu cuenta y tus datos se borran en ese momento, de verdad y no solo ocultos. No se puede deshacer.</p>",
        },
        {
          title: "3. Pide el borrado sin la aplicación",
          content:
            "<p>Si no puedes entrar, escríbenos a <strong>support@davidyero.com</strong> <em>desde la misma dirección de correo de tu cuenta</em>, con el asunto <strong>Delete account - My Link Hub</strong>.</p><p>Usamos esa dirección para comprobar que la cuenta es tuya. Procesamos la solicitud en un plazo máximo de <strong>30 días</strong> y te confirmamos por correo cuando esté hecha.</p>",
        },
        {
          title: "4. Qué datos se eliminan",
          content:
            "<p>Se borran de forma permanente de nuestros servidores:</p><ul><li>Los datos de tu cuenta: correo electrónico, nombre y la versión cifrada de tu contraseña.</li><li>Todos tus perfiles públicos y su contenido: enlaces, portafolio, servicios, productos, testimonios, redes sociales, secciones y calendario.</li><li>Los mensajes de contacto y los correos (leads) que recibiste a través de tus perfiles.</li><li>La analítica de visitas y clics de tus perfiles y tus enlaces cortos.</li><li>Las imágenes y archivos que subiste (avatar, portada, galería, CV).</li><li>Tus sesiones abiertas: el borrado cierra la sesión en todos tus dispositivos.</li></ul>",
        },
        {
          title: "5. Qué se conserva y por qué",
          content:
            "<ul><li><strong>Pagos.</strong> Paddle, nuestro procesador de pagos, conserva el historial de tus compras y facturas según sus propias políticas y obligaciones legales; nosotros no podemos borrarlo.</li></ul><p><strong>Registro de aceptación de los términos.</strong> Conservamos la fecha, las versiones de los términos y de la política de privacidad que aceptaste, el canal (web, iOS o Android) y la dirección IP desde la que lo hiciste, como prueba de la autorización que exige la Ley 1581 de 2012. Ese registro no guarda tu nombre, tu correo ni ningún otro dato de la cuenta.</p><p><strong>Copias de seguridad.</strong> Nuestras copias cifradas de la base de datos pueden conservar una copia hasta <strong>30 días</strong> desde el borrado, tras los cuales se sobrescriben.</p>",
        },
        {
          title: "6. Tu suscripción no se cancela sola",
          content:
            "<p>Borrar la cuenta <strong>no cancela</strong> una suscripción de pago activa. Antes de borrarla, cancélala en <strong>Configuración &gt; Gestionar suscripción</strong>, para que no se te vuelva a cobrar.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 11, 2026",
      sections: [
        {
          title: "1. Which app this is about",
          content:
            "<p>This page explains how to delete your <strong>My Link Hub</strong> (LinkUp) account. My Link Hub is developed by David Yepes (@Davidyero) and available at <strong>www.my-link-hub.com</strong>.</p>",
        },
        {
          title: "2. Delete your account from the app",
          content:
            "<p>This is the fastest route and the deletion is immediate:</p><ol><li>Sign in to My Link Hub.</li><li>Open <strong>Settings</strong> from the side menu.</li><li>Scroll down to the <strong>Danger zone</strong>.</li><li>Type <strong>DELETE</strong> to confirm (<strong>ELIMINAR</strong> if the app is in Spanish).</li><li>Click <strong>Delete my account</strong>.</li></ol><p>Your account and its data are erased right then, for real and not just hidden. The action cannot be undone.</p>",
        },
        {
          title: "3. Request deletion without the app",
          content:
            "<p>If you cannot sign in, email us at <strong>support@davidyero.com</strong> <em>from the same address as your account</em>, using the subject <strong>Delete account - My Link Hub</strong>.</p><p>We use that address to verify the account is yours. We process the request within <strong>30 days</strong> at most and confirm by email once it is done.</p>",
        },
        {
          title: "4. What data is deleted",
          content:
            "<p>Deleting your account permanently erases from our servers:</p><ul><li>Your account data: email address, name and the hashed version of your password.</li><li>All your public profiles and their content: links, portfolio, services, products, testimonials, social links, sections and calendar.</li><li>The contact messages and emails (leads) you received through your profiles.</li><li>The visit and click analytics of your profiles and your short links.</li><li>The images and files you uploaded (avatar, cover, gallery, CV).</li><li>Your open sessions: deletion signs you out on every device.</li></ul>",
        },
        {
          title: "5. What is kept and why",
          content:
            "<ul><li><strong>Payments.</strong> Paddle, our payment processor, keeps your purchase and invoice history under its own policies and legal obligations; we cannot delete it.</li></ul><p><strong>Record of your acceptance of the terms.</strong> We keep the date, the versions of the terms and privacy policy you accepted, the channel (web, iOS or Android) and the IP address you used, as proof of the authorization required by Colombian Law 1581 of 2012. That record does not keep your name, your email or any other account data.</p><p><strong>Backups.</strong> Our encrypted database backups may keep a copy for up to <strong>30 days</strong> after deletion, after which they are overwritten.</p>",
        },
        {
          title: "6. Your subscription is not cancelled automatically",
          content:
            "<p>Deleting your account <strong>does not cancel</strong> an active paid subscription. Cancel it first in <strong>Settings &gt; Manage subscription</strong> so you are not charged again.</p>",
        },
      ],
    },
  },
};

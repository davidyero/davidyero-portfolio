import { type App } from "../../Screens/MyAppsScreen/MyAppsScreen.types";
import { appIcon } from "./appIcon";

export const encuentraTuMascotaApp: App = {
  id: "9",
  name: "Encuentra a tu mascota",
  slug: "encuentra-tu-mascota",
  description:
    "Reportes de mascotas perdidas y encontradas en Colombia. Gratis, sin publicidad.",
  logo: appIcon("encuentra-tu-mascota"),
  accountDeletion: {
    es: {
      lastUpdated: "11 de Diciembre, 2026",
      sections: [
        {
          title: "1. De qué aplicación hablamos",
          content:
            "<p>Esta página explica cómo eliminar tu cuenta de <strong>Encuentra a tu mascota</strong>, desarrollada por David Yepes (@Davidyero) y disponible en <strong>www.encuentra-tu-mascota.com</strong>.</p>",
        },
        {
          title: "2. Borra tu cuenta desde la aplicación",
          content:
            "<p>Es la vía más rápida y el borrado es inmediato:</p><ol><li>Entra con tu cuenta.</li><li>Abre <strong>Mis reportes</strong> (tu nombre en el menú lateral).</li><li>Baja hasta <strong>Borrar cuenta</strong>, en la zona de peligro.</li><li>Escribe <strong>ELIMINAR</strong> para confirmar (<strong>DELETE</strong> si el sitio está en inglés).</li><li>Pulsa <strong>Borrar mi cuenta</strong>.</li></ol><p>Tu cuenta y tus datos se borran en ese momento, de verdad y no solo ocultos. No se puede deshacer.</p>",
        },
        {
          title: "3. Pide el borrado sin la aplicación",
          content:
            "<p>Si no puedes entrar, escríbenos a <strong>support@davidyero.com</strong> <em>desde la misma dirección de correo de tu cuenta</em>, con el asunto <strong>Delete account - Encuentra a tu mascota</strong>.</p><p>Usamos esa dirección para comprobar que la cuenta es tuya. Procesamos la solicitud en un plazo máximo de <strong>30 días</strong> y te confirmamos por correo cuando esté hecha.</p>",
        },
        {
          title: "4. Qué datos se eliminan",
          content:
            "<p>Se borran de forma permanente de nuestros servidores:</p><ul><li>Los datos de tu cuenta: nombre, apellido, correo electrónico, la versión cifrada de tu contraseña y el vínculo con Google si entraste con él.</li><li>Los reportes de mascotas que publicaste, con sus datos de contacto.</li><li>Las fotos de esos reportes, guardadas en nuestro almacenamiento (Cloudflare R2).</li><li>Tus sesiones abiertas.</li></ul>",
        },
        {
          title: "5. Qué se conserva y por qué",
          content:
            "<p><strong>Registro de aceptación de los términos.</strong> Conservamos la fecha, las versiones de los términos y de la política de privacidad que aceptaste, el canal (web, iOS o Android) y la dirección IP desde la que lo hiciste, como prueba de la autorización que exige la Ley 1581 de 2012. Ese registro no guarda tu nombre, tu correo ni ningún otro dato de la cuenta.</p><p><strong>Copias de seguridad.</strong> Nuestras copias cifradas de la base de datos pueden conservar una copia hasta <strong>30 días</strong> desde el borrado, tras los cuales se sobrescriben.</p>",
        },
        {
          title: "6. Sin pagos ni suscripciones",
          content:
            "<p>Encuentra a tu mascota es gratis y no tiene suscripciones, así que no hay nada que cancelar antes de borrar la cuenta.</p>",
        },
      ],
    },
    en: {
      lastUpdated: "December 11, 2026",
      sections: [
        {
          title: "1. Which app this is about",
          content:
            "<p>This page explains how to delete your <strong>Encuentra a tu mascota</strong> account. It is developed by David Yepes (@Davidyero) and available at <strong>www.encuentra-tu-mascota.com</strong>.</p>",
        },
        {
          title: "2. Delete your account from the app",
          content:
            "<p>This is the fastest route and the deletion is immediate:</p><ol><li>Sign in.</li><li>Open <strong>My reports</strong> (your name in the side menu).</li><li>Scroll down to <strong>Delete account</strong>, in the danger zone.</li><li>Type <strong>DELETE</strong> to confirm (<strong>ELIMINAR</strong> if the site is in Spanish).</li><li>Click <strong>Delete my account</strong>.</li></ol><p>Your account and its data are erased right then, for real and not just hidden. The action cannot be undone.</p>",
        },
        {
          title: "3. Request deletion without the app",
          content:
            "<p>If you cannot sign in, email us at <strong>support@davidyero.com</strong> <em>from the same address as your account</em>, using the subject <strong>Delete account - Encuentra a tu mascota</strong>.</p><p>We use that address to verify the account is yours. We process the request within <strong>30 days</strong> at most and confirm by email once it is done.</p>",
        },
        {
          title: "4. What data is deleted",
          content:
            "<p>Deleting your account permanently erases from our servers:</p><ul><li>Your account data: first name, last name, email address, the hashed version of your password and the link to Google if you signed in with it.</li><li>The pet reports you published, with their contact details.</li><li>The photos of those reports, stored in our storage (Cloudflare R2).</li><li>Your open sessions.</li></ul>",
        },
        {
          title: "5. What is kept and why",
          content:
            "<p><strong>Record of your acceptance of the terms.</strong> We keep the date, the versions of the terms and privacy policy you accepted, the channel (web, iOS or Android) and the IP address you used, as proof of the authorization required by Colombian Law 1581 of 2012. That record does not keep your name, your email or any other account data.</p><p><strong>Backups.</strong> Our encrypted database backups may keep a copy for up to <strong>30 days</strong> after deletion, after which they are overwritten.</p>",
        },
        {
          title: "6. No payments or subscriptions",
          content:
            "<p>Encuentra a tu mascota is free and has no subscriptions, so there is nothing to cancel before deleting your account.</p>",
        },
      ],
    },
  },
};

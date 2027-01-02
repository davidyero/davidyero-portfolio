// País de registro deducido por IP (backend 0.5.27, `src/shared/geo/signupCountry.ts`).
// Un solo texto para todas las políticas que lo declaran: si cambia cómo se deduce o
// para qué se usa, se cambia aquí y llega a todas las apps a la vez. El español va
// impersonal para que encaje tanto en las políticas que tutean como en las de «usted».
// Habla solo de esta consulta: no digas aquí que la IP no se guarda, porque el backend la
// conserva aparte como prueba de aceptación de los términos (`src/shared/legal/acceptance.ts`).
export const SIGNUP_COUNTRY = {
  es: "<p><strong>País aproximado:</strong> al crear la cuenta deducimos el país desde el que se hace el registro a partir de la dirección IP de esa conexión, con una base de datos que está en nuestro propio servidor (no se consulta a terceros). De esa consulta solo guardamos el país (por ejemplo, «Colombia»). Es un dato orientativo que usamos para estadísticas internas y nunca para decidir precios ni permisos.</p>",
  en: '<p><strong>Approximate country:</strong> when you create your account we infer the country you sign up from using the IP address of that connection, with a database hosted on our own server (no third party is queried). From that lookup we only store the country (for example, "Colombia"). It is an approximate figure used for internal statistics and never to decide prices or permissions.</p>',
} as const;

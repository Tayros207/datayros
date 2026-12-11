/* ============================================================================
   Datayros — configuración de contacto compartida.

   Un solo lugar para el número, el correo y los enlaces. Lo usan main.js (la
   portada), chat-widget.js y service.js (las páginas de servicio).
   ========================================================================== */

/* ── Configuración de contacto ────────────────────────────────────────────────
   ⚠️ Los dos únicos valores de contacto de todo el proyecto.

   WHATSAPP_NUMBER — formato internacional, solo dígitos: sin +, sin espacios,
   sin guiones ni paréntesis. Ejemplo para +51 987 654 321 → "51987654321".
   Si dejas el + o los espacios, wa.me devuelve un 404.

   Se usan aquí (botones, formulario del hero) y en chat-widget.js. Un solo lugar.
*/
export const WHATSAPP_NUMBER = "51933137048";
export const WHATSAPP_MESSAGE =
  "Hola Datayros, me gustaría recibir más información sobre sus productos y servicios.";
export const EMAIL = "datayros@gmail.com";
export const EMAIL_SUBJECT = "Consulta desde el sitio de Datayros";
export const LINKEDIN_URL = ""; // TODO(Moisés): URL real del perfil.

/* TODO(Moisés) — fuera del alcance de este código, pero pendiente:
   · Crear contacto@datayros.com sobre el dominio propio y reemplazar EMAIL
     (hoy datayros@gmail.com — un Gmail resta seriedad
     B2B, pero no se cambia hasta que el buzón exista).
   · Instalar Vercel Web Analytics (un script, cero LCP) para que todos estos
     cambios sean medibles. */

/** El mismo número, legible: "+51 933 137 048". */
export const WHATSAPP_DISPLAY = "+" + WHATSAPP_NUMBER.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4");

/** Construye el enlace de WhatsApp. Si falta el número, devuelve null. */
export function whatsappUrl(message = WHATSAPP_MESSAGE) {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function emailUrl() {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
}

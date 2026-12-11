/* ============================================================================
   Datayros — comportamiento mínimo de las páginas de servicio.

   Solo lo imprescindible: tema día/noche, botones de contacto y la sombra del
   menú al bajar. Sin animaciones: la página queda completa sin JS.
   ========================================================================== */

import { whatsappUrl, emailUrl } from "./config.js";

/* Botones de WhatsApp y correo (misma lógica que la portada). */
const waHref = whatsappUrl();
document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  const href = el.dataset.waMsg ? whatsappUrl(el.dataset.waMsg) : waHref;
  el.setAttribute("href", href || emailUrl());
  if (href) {
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  }
});
document.querySelectorAll("[data-email]").forEach((el) => {
  el.setAttribute("href", emailUrl());
});

/* Tema día / noche: el <head> ya eligió antes de pintar; aquí solo el botón. */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
function setTheme(theme) {
  if (theme === "night") root.setAttribute("data-theme", "night");
  else root.removeAttribute("data-theme");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "night" ? "#141310" : "#FAFAF7");
  try { localStorage.setItem("dy-theme", theme); } catch (e) {}
}
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") === "night" ? "day" : "night");
  });
}

/* Sombra del menú al bajar. */
const nav = document.querySelector("nav");
if (nav) {
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/*
 * Columna del perfil: foto, certificaciones y estudios.
 */
import type { Hoja } from "./hoja.ts";
import { fila, vacio } from "./piezas.ts";
import { color as c, letra } from "./tema.ts";

export const perfil: Hoja = {
  ".foto": { position: "relative", flex: "none" },
  ".foto>button": { display: "block", width: "100%", height: "100%", position: "relative", overflow: "hidden", borderRadius: "inherit" },
  ".foto img": { width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" },
  ".foto>button::after": { content: vacio, position: "absolute", inset: 0, background: "linear-gradient(rgba(19,21,25,.45),rgba(19,21,25,.92))", opacity: 0, transition: "opacity .2s", borderRadius: "inherit" },
  ".mensaje": { position: "absolute", zIndex: 1, left: 16, right: 16, bottom: 14, textAlign: "left", fontSize: 15.5, lineHeight: 1.3, fontWeight: 600, textWrap: "balance", opacity: 0, transform: "translateY(6px)", transition: "opacity .2s,transform .2s" },
  '.foto>[aria-pressed="true"]::after,.foto>[aria-pressed="true"] .mensaje': { opacity: 1, transform: "none" },
  ".perfil h1": { fontWeight: 650, fontStretch: "112%", letterSpacing: "-.025em", lineHeight: 0.98 },
  ".cargo": { textWrap: "pretty" },
  ".certificaciones": { display: "flex", flexWrap: "wrap" },
  ".certificaciones li": { flex: "1 0 auto" },
  ".certificacion": { ...fila(3), justifyContent: "center", border: "1px solid #3d4149", background: c.panel, borderRadius: 3, fontFamily: letra.codigo, fontWeight: 600, lineHeight: 1, letterSpacing: "-.045em", transition: "border-color .15s,color .15s" },
  "a.certificacion:hover": { borderColor: c.naranja, color: c.naranja },
  ".insignias": { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 },
  ".insignia": { display: "block", width: 52, height: 52, transition: "transform .15s" },
  "a.insignia:hover": { transform: "scale(1.1)" },
  ".insignias img": { width: "100%", height: "100%", objectFit: "contain" },
  ".certificaciones .icono": { width: 11, height: 11 },
  ".estudios li": { display: "grid", gridTemplateColumns: "0.875rem minmax(0,1fr)", gap: 12, position: "relative", lineHeight: 1.35 },
  ".estudios li:not(:last-child)::before": { content: vacio, position: "absolute", left: 6.5, top: 9, bottom: -9, width: "1px", background: c.borde },
  ".estudios li:first-child .titulo": { fontWeight: 600 },
  ".estudios li:first-child .punto,.etapas li:first-child .punto": { background: c.naranja, boxShadow: "0 0 0 .25rem rgba(240,138,44,.22)" },
  ".estudios .titulo": { display: "block", transition: "color .15s", textWrap: "balance" },
  ".estudios li:hover .punto": { background: c.naranja },
  ".estudios li:hover .titulo": { color: c.naranja },
  ".estudios a.titulo:hover": { textDecoration: "underline", textUnderlineOffset: ".18em" },
  ".contacto": { display: "flex", alignItems: "center" },
  ".contacto a": { ...fila(8) },
  ".contacto .correo": { marginRight: "auto" },
  ".contacto a:hover": { color: c.naranja },
};

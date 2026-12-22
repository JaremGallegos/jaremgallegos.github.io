/*
 * Columna de proyectos: filtros, tarjeta y lista.
 */
import type { Hoja } from "./hoja.ts";
import { fila, raya, vacio } from "./piezas.ts";
import { color as c, letra } from "./tema.ts";

export const proyectos: Hoja = {
  ".filtros": { display: "flex", alignItems: "center", color: c.suave, whiteSpace: "nowrap" },
  ".filtros button": { ...fila(9), transition: "color .15s" },
  '.filtros button:hover,.filtros [aria-pressed="true"],.filtros .elegido': { color: c.claro },
  '.filtros [aria-pressed="true"]': { fontWeight: 600 },
  '.filtros [aria-pressed="true"]::before': { content: vacio, width: 7, height: 7, borderRadius: "50%", background: c.naranja },
  ".sector": { marginLeft: "auto" },
  ".sector .icono": { width: 12, height: 12 },
  ".menu": { position: "fixed", inset: "auto", margin: 0, border: 0, background: "#24272d", color: c.lineaClara, borderRadius: 6, padding: "0.5rem 0", width: 190, boxShadow: "0 .6rem 1.75rem rgba(0,0,0,.45)" },
  ".menu button": { display: "block", width: "100%", textAlign: "left", padding: "0.56rem 1.1rem", fontSize: 15 },
  '.menu button:hover,.menu [aria-pressed="true"]': { background: "#30343b", color: c.papel },
  ".tarjeta": { background: c.panel, borderRadius: 6, overflow: "hidden", flex: "none" },
  ".escena": { background: "#171a1e", position: "relative" },
  ".escena svg": { width: "100%" },
  ".rotulos": { display: "flex", justifyContent: "space-between", gap: 12, fontSize: 15 },
  ".rotulos b": { fontWeight: 600 },
  ".alerta": { color: c.rojo },
  ".tarjeta .cuerpo": { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 20 },
  ".tarjeta h3": { fontWeight: 650, fontStretch: "108%", letterSpacing: "-.02em", lineHeight: 1.1 },
  ".tarjeta p": { color: c.medio, marginTop: 6, textWrap: "pretty" },
  ".herramientas": { display: "flex", flexWrap: "wrap", gap: "0.35rem 1rem", fontFamily: letra.codigo, fontSize: 12, color: c.suave, marginTop: 10 },
  ".herramientas li": { ...fila(6) },
  ".herramientas .icono": { width: 16, height: 16 },
  ".play": { width: 60, height: 60, flex: "none", borderRadius: "50%", background: c.naranja, color: c.fondo, display: "grid", placeItems: "center", transition: "box-shadow .2s" },
  ".play:hover": { boxShadow: "0 0 0 .45rem rgba(240,138,44,.28)" },
  ".play .icono": { width: 24, height: 24 },
  ".fila": { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, borderTop: `1px solid ${c.linea}`, position: "relative", textAlign: "left", fontSize: 16, fontWeight: 500, color: c.suave, transition: "color .15s" },
  ".fila .suave": { fontSize: 13, fontWeight: 400 },
  ".fila:hover": { color: c.claro },
  ".fila.activa": { color: c.claro, fontWeight: 600 },
  ".fila.activa::before": raya,
  ".sin-resultados": { borderTop: `1px solid ${c.linea}`, padding: "1.1rem 0" },
};

/*
 * Lo que comparten todas las secciones. Si solo lo usa una, no va aquí.
 */
import type { Hoja } from "./hoja.ts";
import { fila } from "./piezas.ts";
import { color as c, letra } from "./tema.ts";

export const base: Hoja = {
  "*,*::before,*::after": { boxSizing: "border-box", margin: 0, padding: 0 },
  "[hidden]": { display: "none !important" },
  'html[lang="es"] body [lang="en"],html[lang="en"] body [lang="es"]': { display: "none !important" },
  html: { background: c.fondo, colorScheme: "dark", webkitTextSizeAdjust: "100%" },
  body: { background: c.fondo, color: c.claro, fontFamily: letra.titulos, fontSize: 14, lineHeight: 1.45 },
  "button,input": { font: "inherit", color: "inherit", letterSpacing: "inherit", background: "none", border: 0 },
  "button,a": { cursor: "pointer", touchAction: "manipulation" },
  a: { color: "inherit", textDecoration: "none" },
  "ul,ol": { listStyle: "none" },
  "img,svg,video": { display: "block", maxWidth: "100%" },
  ":focus-visible": { outline: `2px solid ${c.naranja}`, outlineOffset: "2px" },
  ".oculto": { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  ".suave": { color: c.suave },
  ".minuscula": { textTransform: "lowercase" },
  ".icono": { width: 15, height: 15, flex: "none" },
  ".dato": { display: "flex", justifyContent: "space-between", gap: 12 },
  ".desplaza": {
    overflowY: "auto", scrollbarWidth: "none", "--arriba": "0px", "--abajo": "0px",
    maskImage: "linear-gradient(transparent,#000 var(--arriba),#000 calc(100% - var(--abajo)),transparent)",
  },
  ".desplaza:focus-visible": { outlineOffset: "-2px" },
  ".punto": { width: "var(--tam)", height: "var(--tam)", borderRadius: "50%", background: "#7d828c", justifySelf: "center", marginTop: 9, transform: "translateY(-50%)", position: "relative", zIndex: 1, transition: "background .15s" },

  ".idioma": { display: "flex", border: `1px solid ${c.borde}`, borderRadius: 4, overflow: "hidden", background: c.fondo, flex: "none" },
  ".idioma button": { fontSize: 13, fontWeight: 600, lineHeight: 1, padding: "0.56rem 0.75rem", color: c.medio },
  '.idioma [aria-pressed="true"]': { background: c.claro, color: c.fondo },
  ".idioma button:focus-visible": { outlineOffset: "-3px" },
  ".boton": { ...fila(10), justifyContent: "center", background: c.claro, color: c.fondo, borderRadius: 4, padding: 13, fontWeight: 600, width: "100%", transition: "background .15s" },
  ".boton:hover": { background: c.naranja },
  ".boton.oscuro": { background: c.fondo, color: c.papel, width: "fit-content", padding: "1.05rem 1.5rem", fontSize: 18, fontWeight: 650, lineHeight: 1, marginTop: 26 },
  ".boton.oscuro:hover": { background: c.naranja, color: c.fondo },
  ".accion": { ...fila(7), fontWeight: 600, whiteSpace: "nowrap" },
  ".accion:hover": { color: c.naranja },
  ".si-grande,.grande .si-normal,.si-pausa,.en-pausa .si-corre": { display: "none" },
  ".grande .si-grande,.en-pausa .si-pausa": { display: "inline" },
  ".zoom": { display: "flex", alignItems: "center", border: `1px solid ${c.borde}`, borderRadius: 4, fontWeight: 600 },
  ".zoom button": { padding: "0.5rem 0.85rem", lineHeight: 1.2 },
  ".zoom output": { minWidth: 44, textAlign: "center" },
  ".cerrar": { ...fila(10), background: c.fondo, color: c.papel, borderRadius: 5, padding: "0.75rem 1rem", fontSize: 15, fontWeight: 650, lineHeight: 1, transition: "background .15s" },
  ".cerrar:hover": { background: c.naranja, color: c.fondo },
  ".barra": { ...fila(20), justifyContent: "space-between", background: c.fondo, color: c.claro, fontWeight: 600 },
  ".explica": { background: c.papel, color: c.fondo },
  ".explica h2": { fontWeight: 650, fontStretch: "104%", letterSpacing: "-.026em", lineHeight: 1.06, textWrap: "balance" },
  ".explica p": { fontFamily: letra.lectura, textWrap: "pretty" },
  ".borrador": { position: "fixed", zIndex: 20, left: "50%", transform: "translateX(-50%)", background: "#24272d", color: c.medio, border: `1px solid ${c.borde}`, borderRadius: 20, padding: "0.3rem 0.9rem", fontSize: 12.5, whiteSpace: "nowrap", pointerEvents: "none" },
};

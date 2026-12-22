/*
 * Ventana del proyecto: video, documentos y botón de cerrar.
 */
import type { Hoja } from "./hoja.ts";
import { fila, raya } from "./piezas.ts";
import { color as c, letra } from "./tema.ts";

export const modal: Hoja = {
  ".modal": { border: 0, color: c.fondo, background: "none", overflow: "hidden", margin: "auto", maxWidth: "none", maxHeight: "none" },
  ".modal[open]": { animation: "abrir .22s ease-out" },
  ".modal::backdrop": { animation: "aparecer .22s" },
  ".marco": { background: c.claro, height: "100%" },
  ".cabecera": { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 },
  ".cabecera b": { fontWeight: 600 },
  ".modal .suave,.lateral .suave": { color: c.suaveClaro },
  ".modal .escena .suave": { color: c.suave },
  ".modal .escenario": { background: c.fondo, color: c.claro, position: "relative" },
  ".modal .escena": { background: "none" },
  ".modal video": { width: "100%", height: "100%", background: "#000" },
  ".controles": { ...fila(16), position: "absolute", fontWeight: 600 },
  ".controles input": { flex: 1, minWidth: 0, appearance: "none", height: 5, borderRadius: 3, background: `linear-gradient(90deg,${c.naranja} var(--avance,0%),#3d4149 var(--avance,0%))`, cursor: "pointer" },
  ".controles input::-webkit-slider-thumb": { appearance: "none", width: 14, height: 14, borderRadius: "50%", background: c.claro },
  ".controles input::-moz-range-thumb": { width: 14, height: 14, border: 0, borderRadius: "50%", background: c.claro },
  ".tiempo": { fontVariantNumeric: "tabular-nums" },
  ".controles .icono.si-pausa": { display: "none" },
  ".en-pausa .controles .icono.si-pausa": { display: "block" },
  ".ampliable": { overflow: "auto", "--zoom": "1" },
  ".modal .ampliable": { width: "100%", height: "100%", padding: 12 },
  ".modal .ampliable svg": { width: "calc(100%*var(--zoom))", height: "calc(100%*var(--zoom))", maxWidth: "none", fontFamily: letra.titulos },
  ".ficha": { height: "100%", display: "grid", placeContent: "center", justifyItems: "center", gap: 20 },
  ".ficha svg:not(.icono)": { width: 208 },
  ".ficha .boton": { width: "fit-content", padding: "0.8rem 1.25rem" },
  ".indice h2": { fontWeight: 650, fontStretch: "106%", letterSpacing: "-.025em", lineHeight: 1.06, textWrap: "balance" },
  ".indice .nombre": { fontSize: 15, marginTop: 12 },
  ".indice .dato": { fontSize: 13, marginTop: 6 },
  ".indice .herramientas": { color: c.suaveClaro, marginBottom: 22 },
  ".documento": { display: "grid", alignItems: "center", width: "100%", textAlign: "left", borderTop: `1px solid ${c.lineaClara}`, position: "relative" },
  ".documento svg": { background: c.fondo, borderRadius: 5, width: "100%" },
  ".documento b": { display: "block", fontWeight: 600, letterSpacing: "-.012em", lineHeight: 1.25, marginBottom: 2 },
  ".documento:hover b,.pregunta>a:hover b,.evidencia[href]:hover b": { textDecoration: "underline", textUnderlineOffset: ".18em", textDecorationThickness: "1.5px" },
  ".documento.activo::before,.pregunta.activa::before": { ...raya, height: "3px" },
};

/*
 * Columna de experiencia y visor de fotos.
 */
import type { Hoja } from "./hoja.ts";
import { color as c } from "./tema.ts";

export const experiencia: Hoja = {
  ".empresa": { borderTop: `1px solid ${c.linea}`, paddingTop: 12 },
  ".empresa+.empresa": { marginTop: 22 },
  ".empresa h3": { display: "flex", justifyContent: "space-between", gap: 12, fontWeight: 400, marginBottom: 12 },
  ".empresa h3 b": { fontWeight: 600 },
  ".puesto": { display: "grid" },
  ".puesto+.puesto": { marginTop: 16 },
  ".cifra": { fontWeight: 650, fontStretch: "86%", letterSpacing: "-.04em", lineHeight: 0.82 },
  ".actual .cifra": { color: c.naranja },
  ".resultado": { lineHeight: 1.25, marginTop: 7 },
  ".detalle": { position: "relative" },
  ".detalle h4": { fontSize: 16, fontWeight: 600, lineHeight: 1.25 },
  ".detalle p": { lineHeight: 1.38, marginTop: 4, textWrap: "pretty" },
  ".medios": { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 },
  ".medios>*": { width: 50, height: 38, borderRadius: 3, overflow: "hidden", background: "#24272d", display: "grid", placeItems: "center", fontSize: 11.5, fontWeight: 600 },
  ".medios img": { width: "100%", height: "100%", objectFit: "cover", transition: "transform .25s" },
  ".medios button:hover img": { transform: "scale(1.12)" },
  ".visor-imagen": { margin: "auto", border: 0, background: "none", maxWidth: "92vw", maxHeight: "92dvh", overflow: "visible" },
  ".visor-imagen::backdrop,.modal::backdrop,.visor-pdf::backdrop": { background: "rgba(8,9,11,.76)" },
  ".visor-imagen img": { maxWidth: "92vw", maxHeight: "80dvh", width: 720, borderRadius: 6 },
  ".visor-imagen .cerrar": { margin: "0 0 .75rem auto", background: c.claro, color: c.fondo },
};

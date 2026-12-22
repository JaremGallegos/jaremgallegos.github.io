/*
 * Convierte la página en un CV o un artículo en papel.
 *
 * Los "!important" son a propósito: hay que ganarle a lo que el sitio
 * oculta mientras se navega.
 */
import { cuando } from "./hoja.ts";

export const impresion = cuando("print", {
  html: { fontSize: "11pt", background: "#fff", colorScheme: "light" },
  "body,.articulos": { background: "#fff", color: "#000", padding: 0, height: "auto", display: "block" },
  ".idioma,.pestanas,.franja,.borrador,.barra,.lateral,.interactivo,.investigacion,.modal,.filtros,.medios,.lista,.play,.escena,.acciones .boton,.foto": { display: "none !important" },
  ".suave,.tarjeta p,.titulo-formal": { color: "#444" },
  ".portafolio,.columna,.lector,.lector>article": { display: "block !important", height: "auto", maxWidth: "none", overflow: "visible", padding: 0, background: "none" },
  "[data-imprimir=\"articulo\"] .portafolio": { display: "none !important" },
  "[data-imprimir=\"cv\"] .articulos": { display: "none !important" },
  "[data-imprimir=\"articulo\"] .lector>article[hidden]": { display: "none !important" },
  ".desplaza,.ampliable": { overflow: "visible", maskImage: "none", height: "auto" },
  ".papel": { display: "block !important", padding: 0, background: "none" },
  ".hoja": { zoom: 1, maxWidth: "none", boxShadow: "none", padding: 0 },
  ".tarjeta,.tarjeta[hidden]": { display: "block !important", background: "none", breakInside: "avoid" },
  ".tarjeta .cuerpo": { padding: "0 0 1rem" },
  ".tarjeta h3": { fontSize: 16 },
  ".tarjeta .herramientas": { display: "block" },
  ".empresa": { breakInside: "avoid", borderColor: "#bbb" },
  ".cifra,.actual .cifra": { fontSize: 34, color: "#000" },
  ".certificaciones li": { background: "none", borderColor: "#999", color: "#000" },
  ".contacto .texto": { position: "static", width: "auto", height: "auto", clipPath: "none" },
  ".contacto a": { width: "auto", height: "auto", border: 0, color: "#000" },
  ".columna": { marginBottom: 24 },
  ".columna h2": { fontSize: 18, margin: "0 0 .75rem" },
});

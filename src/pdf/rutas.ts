/* Nombre de cada PDF. El del CV lleva tu nombre porque acaba en la carpeta de un reclutador junto a otros cien. */
import type { Idioma } from "../nucleo/bi.ts";

export const rutaCv = (p: { nombre: string; apellido: string }, idioma: Idioma) =>
  `pdf/CV-${`${p.nombre} ${p.apellido}`.trim().replace(/\s+/g, "-")}-${idioma}.pdf`;
export const rutaArticulo = (id: string, idioma: Idioma) => `pdf/articulo-${id}-${idioma}.pdf`;
/* La vista en pantalla vive junto a su PDF. */
export const rutaVista = (pdf: string) => pdf.replace(/\.pdf$/, ".svg");

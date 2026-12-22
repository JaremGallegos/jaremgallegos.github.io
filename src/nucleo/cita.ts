/* Referencia de un artículo. La usan el botón Citar y el PDF, y tiene que ser la misma. */
import type { Bi, Idioma } from "./bi.ts";

export const cita = (a: { titulo: Bi; anio: number; doi?: string | undefined }, autor: string, idioma: Idioma) =>
  `${autor} (${a.anio}). ${a.titulo[idioma]}.${a.doi ? ` https://doi.org/${a.doi}` : ""}`;

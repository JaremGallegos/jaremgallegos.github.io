/*
 * DOI, copiar y citar. Sin DOI real no se muestra ninguno: inventar uno es
 * mentir con formato.
 */
import type { Articulo } from "../datos/esquemas.ts";
import { IDIOMAS } from "../nucleo/bi.ts";
import { cita } from "../nucleo/cita.ts";
import { el } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { externo, type Ui } from "./comunes.ts";

/* Los DOI de Zenodo abren su ficha directamente. Los demás pasan por doi.org, que sabe a dónde van. */
const paginaDoi = (doi: string) => {
  const registro = doi.match(/^10\.5281\/zenodo\.(\d+)$/)?.[1];
  return registro ? `https://zenodo.org/records/${registro}` : `https://doi.org/${doi}`;
};
export const enlaceDoi = (a: Articulo) => a.doi && el("a", { class: "doi", href: paginaDoi(a.doi), ...externo }, `DOI ${a.doi}`);

export const accionesCita = (a: Articulo, autor: string, ui: Ui) =>
  el("div", { class: "acciones-articulo" },
    a.doi && el("button", { type: "button", class: "borde", "data-copiar": `https://doi.org/${a.doi}` }, icono("copiar"), el("span", {}, ui("copiarDoi"))),
    IDIOMAS.map((l) => el("button", { type: "button", class: "borde", lang: l, "data-copiar": cita(a, autor, l) }, icono("citar"), el("span", {}, ui("citar")))));

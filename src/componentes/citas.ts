/*
 * DOI, copiar y citar. Sin DOI real no se muestra ninguno: inventar uno es mentir con formato.
 */
import type { Articulo } from "../datos/esquemas.ts";
import { el } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { externo, type Ui } from "./comunes.ts";

export const enlaceDoi = (a: Articulo) => a.doi && el("a", { class: "doi", href: `https://doi.org/${a.doi}`, ...externo }, `doi.org/${a.doi}`);

export const accionesCita = (a: Articulo, autor: string, ui: Ui) =>
  el("div", { class: "acciones-articulo" },
    a.doi && el("button", { type: "button", class: "borde", "data-copiar": `https://doi.org/${a.doi}` }, icono("copiar"), el("span", {}, ui("copiarDoi"))),
    el("button", { type: "button", class: "borde", "data-copiar": `${autor} (${a.anio}). ${a.titulo.es}.${a.doi ? ` https://doi.org/${a.doi}` : ""}` }, icono("citar"), el("span", {}, ui("citar"))));

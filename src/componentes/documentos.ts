/*
 * Cómo se muestra cada clase de documento dentro de un proyecto.
 *
 * Hay una entrada por clase y TypeScript exige que estén todas. Para añadir
 * una, agrégala al esquema y aquí. Si empiezas a escribir
 * "if (d.clase === ...)" en otro archivo, para: eso va en este.
 */
import type { Documento, Proyecto } from "../datos/esquemas.ts";
import { bruto, el, type Hijo } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { diagramas } from "../simulaciones/diagramas.ts";
import { simulaciones } from "../simulaciones/indice.ts";
import { documentos as dibujos } from "../simulaciones/miniaturas.ts";
import { conIcono, escena, externo, type Ui } from "./comunes.ts";

type Clase = Documento["clase"];
type De<C extends Clase> = Extract<Documento, { clase: C }>;

export interface Vista<D> {
  readonly ampliable: boolean;
  dibujo(d: D): string;
  nota(d: D, p: Proyecto, ui: Ui): Hijo;
  contenido(d: D, p: Proyecto, ui: Ui): Hijo;
}

const reloj = (segundos: number) => `${Math.floor(segundos / 60)}:${String(Math.floor(segundos % 60)).padStart(2, "0")}`;
const duracion = (p: Proyecto) => Math.round(simulaciones[p.simulacion].duracion);
const ficha = (dibujo: string, enlace: Hijo) =>
  el("div", { class: "ficha" }, el("svg", { viewBox: "0 0 104 78", "aria-hidden": "true" }, bruto(dibujo)), enlace);

/* Mientras no haya video grabado se reproduce la simulación: un hueco negro no explica nada. */
const reproductor = (p: Proyecto, ui: Ui) => [
  escena(p.simulacion, simulaciones[p.simulacion], { "data-reproductor": "" }),
  el("div", { class: "controles" },
    el("button", { type: "button", "data-pausa": "" }, icono("pausa", "icono si-corre"), icono("play", "icono si-pausa"),
      el("span", { class: "oculto si-corre" }, ui("pausar")), el("span", { class: "oculto si-pausa" }, ui("reproducir"))),
    el("input", { type: "range", min: 0, max: simulaciones[p.simulacion].duracion, step: 0.1, value: 0, "aria-label": "Tiempo / Time" }),
    el("span", { class: "tiempo" }, el("span", { "data-reloj": "" }, "0:00"), ` / ${reloj(duracion(p))}`)),
];

const vistas: { readonly [C in Clase]: Vista<De<C>> } = {
  video: {
    ampliable: false,
    dibujo: () => dibujos.video,
    nota: (d, p) => reloj(d.segundos ?? duracion(p)),
    contenido: (d, p, ui) =>
      d.archivo ? el("video", { src: d.archivo, controls: true, playsinline: true, preload: "metadata" }) : reproductor(p, ui),
  },
  diagrama: {
    ampliable: true,
    dibujo: (d) => dibujos[d.dibujo],
    nota: (_d, _p, ui) => ui("diagrama"),
    contenido: (d) =>
      el("div", { class: "ampliable", tabindex: 0 }, el("svg", { viewBox: diagramas[d.dibujo].ventana, role: "img" }, bruto(diagramas[d.dibujo].dibujo))),
  },
  pdf: {
    ampliable: false,
    dibujo: () => dibujos.pdf,
    nota: () => "PDF",
    contenido: (d, _p, ui) =>
      ficha(dibujos.pdf, d.archivo && conIcono("a", { class: "boton", href: d.archivo, ...externo }, "descargar", ui("descargarPdf"))),
  },
  codigo: {
    ampliable: false,
    dibujo: () => dibujos.codigo,
    nota: (_d, _p, ui) => ui("repositorio"),
    contenido: (d, _p, ui) =>
      ficha(dibujos.codigo, d.enlace && conIcono("a", { class: "boton", href: d.enlace, ...externo }, "codigo", ui("abrirRepositorio"))),
  },
};

/* TypeScript no sabe que la clave y el documento van juntos. Nosotros sí: por eso la conversión. */
export const vistaDe = (d: Documento) => vistas[d.clase] as Vista<Documento>;

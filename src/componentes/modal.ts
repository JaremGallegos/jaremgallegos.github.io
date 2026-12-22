/*
 * Ventana de un proyecto: a la izquierda el documento elegido, a la derecha la lista.
 * No sabe qué clases de documento existen. Eso lo resuelve documentos.ts.
 */
import type { Documento, Proyecto } from "../datos/esquemas.ts";
import { bruto, clases, el, t } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { marca } from "../nucleo/marcas.ts";
import { agrandar, zoom, type Ui } from "./comunes.ts";
import { vistaDe } from "./documentos.ts";

const botonCerrar = (ui: Ui) => el("button", { type: "button", class: "cerrar", "data-cerrar": "" }, ui("cerrar"), icono("cerrar"));

const cabecera = (p: Proyecto, ui: Ui) =>
  el("div", { class: "cabecera" },
    el("b", {}, el("span", { class: "en-escritorio" }, ui("proyecto")), el("span", { class: "en-movil" }, t(p.nombre))), botonCerrar(ui));

const panel = (d: Documento, i: number, p: Proyecto, ui: Ui) =>
  el("div", { class: "panel", "data-panel": i, hidden: i > 0 },
    el("div", { class: "barra" }, el("span", {}, t(d.nombre)), vistaDe(d).ampliable && zoom(ui), agrandar(ui)),
    el("div", { class: "escenario" }, vistaDe(d).contenido(d, p, ui)),
    el("div", { class: "explica" }, el("h2", {}, t(d.titulo)), el("p", {}, t(d.texto))));

const entrada = (d: Documento, i: number, p: Proyecto, ui: Ui) =>
  el("button", { type: "button", class: clases("documento", i === 0 && "activo"), "data-ver": i },
    el("svg", { viewBox: "0 0 104 78", "aria-hidden": "true" }, bruto(vistaDe(d).dibujo(d))),
    el("span", {}, el("b", {}, t(d.nombre)), el("span", { class: "suave" }, vistaDe(d).nota(d, p, ui))));

const indice = (p: Proyecto, ui: Ui) =>
  el("div", { class: "indice" },
    el("h2", { id: `titulo-${p.id}` }, t(p.pregunta)),
    el("p", { class: "nombre" }, t(p.nombre)),
    el("p", { class: "dato suave" },
      el("span", {}, ui(p.tipo), ", ", el("span", { class: "minuscula" }, ui(p.sector)))),
    p.herramientas.length > 0 && el("ul", { class: "herramientas" }, p.herramientas.map((h) => el("li", {}, marca(h), h))),
    p.documentos.map((d, i) => entrada(d, i, p, ui)));

export const modal = (p: Proyecto, ui: Ui) =>
  el("dialog", { class: "modal", id: `modal-${p.id}`, "data-modal": p.id, "aria-labelledby": `titulo-${p.id}` },
    el("div", { class: "marco" }, cabecera(p, ui),
      el("div", { class: "visor" }, p.documentos.map((d, i) => panel(d, i, p, ui))), indice(p, ui)));

export const visorImagen = (ui: Ui) =>
  el("dialog", { class: "visor-imagen", id: "visor-imagen" }, botonCerrar(ui), el("img", { alt: "" }));

export const visorPdf = (ui: Ui) =>
  el("dialog", { class: "visor-pdf", id: "visor-pdf", "aria-labelledby": "titulo-visor-pdf" },
    el("div", { class: "barra" },
      el("b", { id: "titulo-visor-pdf", "data-titulo-pdf": "" }), zoom(ui),
      el("a", { class: "descargar", "data-descargar": "", href: "#", download: true }, icono("descargar"), el("span", { class: "texto" }, ui("descargar"))),
      botonCerrar(ui)),
    el("div", { class: "ampliable", tabindex: 0 }, el("img", { alt: "" })));

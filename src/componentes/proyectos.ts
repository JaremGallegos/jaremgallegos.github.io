/*
 * Columna de proyectos: filtros, proyecto destacado y lista.
 */
import { SECTORES, TIPOS, type Proyecto } from "../datos/esquemas.ts";
import { clases, el, t } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { marca } from "../nucleo/marcas.ts";
import { simulaciones } from "../simulaciones/indice.ts";
import { escena, selectorIdioma, type Ui } from "./comunes.ts";

const filtros = (ui: Ui) =>
  el("div", { class: "filtros" },
    ["todos", ...TIPOS].map((f) => el("button", { type: "button", "data-tipo": f, "aria-pressed": String(f === "todos") }, ui(f))),
    el("button", { type: "button", class: "sector", popovertarget: "menu-sector" },
      ["sector", ...SECTORES].map((s) => el("span", { "data-nombre": s, hidden: s !== "sector" }, ui(s))), icono("abajo")));

/* Va fuera de la fila de filtros: en el celular esa fila se desliza y recortaría el menú. */
const menuSector = (ui: Ui) =>
  el("div", { id: "menu-sector", class: "menu", popover: "auto" },
    ["todos", ...SECTORES].map((s) => el("button", { type: "button", "data-sector": s, "aria-pressed": String(s === "todos") }, ui(s))));

const tarjeta = (p: Proyecto, i: number, ui: Ui) =>
  el("article", { class: "tarjeta", "data-proyecto": p.id, hidden: i > 0 },
    escena(p.simulacion, simulaciones[p.simulacion]),
    el("div", { class: "cuerpo" },
      el("div", {}, el("h3", {}, t(p.nombre)), el("p", {}, t(p.resumen)),
        p.herramientas.length > 0 && el("ul", { class: "herramientas" }, p.herramientas.map((h) => el("li", {}, marca(h), h)))),
      el("a", { class: "play", href: `#proyecto/${p.id}` }, icono("play"), el("span", { class: "oculto" }, ui("abrirProyecto"), ": ", t(p.nombre)))));

const fila = (p: Proyecto, i: number, ui: Ui) =>
  el("button", { type: "button", class: clases("fila", i === 0 && "activa"), "data-elegir": p.id, "data-de-tipo": p.tipo, "data-de-sector": p.sector },
    el("span", {}, t(p.nombre)), el("span", { class: "suave" }, ui(p.tipo), ", ", el("span", { class: "minuscula" }, ui(p.sector))), icono("entrar"));

export const proyectos = (lista: readonly Proyecto[], ui: Ui) =>
  el("section", { class: "columna proyectos", id: "proyectos" },
    el("header", {}, el("h2", {}, ui("proyectos")), selectorIdioma(ui)),
    filtros(ui), menuSector(ui),
    lista.map((p, i) => tarjeta(p, i, ui)),
    el("div", { class: "lista desplaza" },
      lista.map((p, i) => fila(p, i, ui)), el("p", { class: "suave sin-resultados", hidden: true }, ui("sinResultados"))));

/*
 * Columna de experiencia: una empresa, uno o varios puestos.
 */
import type { Experiencia } from "../datos/esquemas.ts";
import { clases, el, t } from "../nucleo/elementos.ts";
import { externo, selectorIdioma, type Ui } from "./comunes.ts";

type Empresa = Experiencia["empresas"][number];
type Puesto = Empresa["puestos"][number];
type Medio = Puesto["medios"][number];

const medio = (m: Medio) =>
  m.imagen
    ? el("button", { type: "button", "data-imagen": m.imagen }, el("img", { src: m.imagen, alt: "", loading: "lazy" }), el("span", { class: "oculto" }, t(m.texto)))
    : m.pdf
      ? el("a", { href: m.pdf, ...externo }, "PDF", el("span", { class: "oculto" }, t(m.texto)))
      : el("span", {}, "PDF");

const puesto = (p: Puesto, esActual: boolean, conFecha: boolean) =>
  el("div", { class: clases("puesto", esActual && "actual") },
    el("div", {}, el("div", { class: "cifra" }, p.cifra), el("div", { class: "resultado suave" }, t(p.resultado))),
    el("div", { class: "detalle" },
      el("h4", {}, t(p.cargo)),
      conFecha && p.periodo && el("div", { class: "suave fecha" }, t(p.periodo)),
      el("p", {}, t(p.detalle)),
      p.medios.length > 0 && el("div", { class: "medios" }, p.medios.map(medio))));

/*
 * El naranja es solo para el puesto de hoy: el primero de la primera empresa.
 * La fecha del puesto aparece cuando hay varios; con uno repetiría la de arriba.
 */
const empresa = (e: Empresa, esPrimera: boolean) => {
  const varios = e.puestos.length > 1;
  return el("article", { class: clases("empresa", varios && "varios") },
    el("h3", {}, el("b", {}, e.nombre), el("span", { class: "suave" }, t(e.periodo))),
    e.puestos.map((p, i) => puesto(p, esPrimera && i === 0, varios)));
};

export const experiencia = ({ frase, empresas }: Experiencia, ui: Ui) =>
  el("section", { class: "columna experiencia", id: "experiencia" },
    el("header", {}, el("h2", {}, ui("experiencia")), selectorIdioma(ui)),
    el("p", { class: "frase" }, t(frase.fuerte), " ", el("span", { class: "suave" }, t(frase.suave))),
    el("div", { class: "desplaza", tabindex: 0 }, empresas.map((e, i) => empresa(e, i === 0))));

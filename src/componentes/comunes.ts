/*
 * Piezas que usa más de un componente. Si la usa uno solo, vive con él.
 */
import { IDIOMAS, type Bi, type Idioma } from "../nucleo/bi.ts";
import { bruto, el, t, type Hijo, type Nodo } from "../nucleo/elementos.ts";
import { icono, type Icono } from "../nucleo/iconos.ts";
import type { Cuadro, Simulacion } from "../simulaciones/trazos.ts";
import { rutaVista } from "../pdf/rutas.ts";
import { VENTANA } from "../simulaciones/indice.ts";

export type Ui = (clave: string) => Nodo;
/* Un texto que falta rompe la generación. Mejor aquí que un botón vacío en producción. */
export const crearUi = (interfaz: Record<string, Bi>): Ui => (clave) => {
  const texto = interfaz[clave];
  if (!texto) throw new Error(`Falta "${clave}" en contenido/interfaz.yaml`);
  return t(texto);
};

export const selectorIdioma = (ui: Ui) =>
  el("div", { class: "idioma", role: "group" }, el("span", { class: "oculto" }, ui("idioma")),
    ...IDIOMAS.map((l) => el("button", { type: "button", "data-idioma": l }, l.toUpperCase())));

/* El texto existe siempre, aunque los estilos lo oculten: un icono solo no le dice nada a un lector de pantalla. */
export const conIcono = (etiqueta: "a" | "button", atributos: Record<string, string | boolean | undefined>, nombre: Icono, texto: Hijo) =>
  el(etiqueta, { ...(etiqueta === "button" && { type: "button" }), ...atributos }, icono(nombre), el("span", { class: "texto" }, texto));

/*
 * Botón que abre un documento en el visor. Hay uno por idioma: el PDF en
 * español no le sirve a quien lee en inglés.
 */
export const verPdf = (clase: string, contenido: Hijo, ruta: (idioma: Idioma) => string, titulo: Bi) =>
  IDIOMAS.map((l) =>
    el("a", { class: clase, lang: l, href: ruta(l), "data-vista": rutaVista(ruta(l)), "data-titulo": titulo[l], "aria-haspopup": "dialog" }, icono("articulos"), contenido));

export const externo = { target: "_blank", rel: "noopener" };

const rotulos = (c: Cuadro) =>
  el("div", { class: "rotulos" },
    el("span", { "data-fase": "" }, el("b", {}, t(c.fase)), " ", el("span", { class: "suave" }, t(c.nota))),
    el("b", { "data-estado": "", class: c.alerta && c.estado ? "alerta" : "" }, c.estado && t(c.estado)));

/* Sale ya dibujada en su portada, así se ve algo aunque el código del navegador no cargue. */
export function escena(nombre: string, sim: Simulacion, extra: Record<string, string> = {}): Nodo {
  const c = sim.dibujar(sim.portada);
  return el("div", { class: "escena", "data-simulacion": nombre, ...extra }, rotulos(c),
    el("svg", { viewBox: VENTANA, "aria-hidden": "true" }, bruto(c.svg)));
}

export const zoom = (ui: Ui) =>
  el("div", { class: "zoom" },
    el("button", { type: "button", "data-zoom": "-1" }, el("span", { "aria-hidden": "true" }, "−"), el("span", { class: "oculto" }, ui("alejar"))),
    el("output", {}, "100%"),
    el("button", { type: "button", "data-zoom": "1" }, el("span", { "aria-hidden": "true" }, "+"), el("span", { class: "oculto" }, ui("acercar"))));

export const agrandar = (ui: Ui) =>
  el("button", { type: "button", class: "accion agrandar", "data-agrandar": "", "aria-pressed": "false" }, icono("agrandar"),
    el("span", { class: "si-normal" }, ui("agrandar")), el("span", { class: "si-grande" }, ui("reducir")));

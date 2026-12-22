/*
 * Vista de artículos: el lector a la izquierda y las preguntas a la derecha.
 */
import type { Articulo } from "../datos/esquemas.ts";
import { bruto, el, t } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { miniaturas, PORTADA_MINIATURA } from "../simulaciones/miniaturas.ts";
import { rutaArticulo } from "../pdf/rutas.ts";
import { accionesCita, enlaceDoi } from "./citas.ts";
import { agrandar, descargas, selectorIdioma, zoom, type Ui } from "./comunes.ts";
import { interactivo } from "./interactivo.ts";
import { evidencias, investigacion } from "./investigacion.ts";

const MODOS = ["interactivo", "lectura"] as const;

const hoja = (a: Articulo, autor: string) =>
  el("div", { class: "papel ampliable", tabindex: 0 },
    el("div", { class: "hoja" }, el("h1", {}, t(a.titulo)), el("p", { class: "firma" }, autor, el("br"), a.anio, a.doi && `, DOI ${a.doi}`),
      el("div", { class: "prosa", lang: "es" }, bruto(a.cuerpo.es)), el("div", { class: "prosa", lang: "en" }, bruto(a.cuerpo.en))));

const modos = (a: Articulo, ui: Ui) =>
  a.simulacion
    ? el("div", { class: "modos" }, MODOS.map((m) => el("button", { type: "button", "data-ver-modo": m, "aria-pressed": String(m === "interactivo") }, ui(m))))
    : el("span", { class: "modos-vacio" });

const barra = (a: Articulo, ui: Ui) =>
  el("div", { class: "barra" },
    el("a", { class: "accion volver-lista en-movil", href: "#articulos" }, icono("izquierda"), ui("articulos")),
    a.investigacion && el("a", { class: "accion volver-articulo", href: `#articulos/${a.id}`, hidden: true }, icono("izquierda"), ui("volverSimulacion")),
    modos(a, ui), zoom(ui), agrandar(ui), descargas("accion", el("span", { class: "texto" }, ui("descargarPdf")), (l) => rutaArticulo(a.id, l)));

const lectura = (a: Articulo, autor: string, ui: Ui) =>
  el("article", { "data-articulo": a.id, hidden: true, "data-modo": a.simulacion ? "interactivo" : "lectura" },
    barra(a, ui), a.simulacion && interactivo(a, ui), hoja(a, autor), a.investigacion && investigacion(a, a.investigacion, ui));

const miniatura = (a: Articulo) =>
  el("svg", { class: "miniatura", viewBox: "0 0 104 78", "data-miniatura": a.miniatura, "aria-hidden": "true" }, bruto(miniaturas[a.miniatura](PORTADA_MINIATURA)));

/* La ficha va fuera del enlace: el DOI es otro enlace y uno dentro de otro no es válido. */
const ficha = (a: Articulo, ui: Ui) =>
  el("p", { class: "ficha-articulo suave" }, el("span", {}, ui(a.clase), `, ${a.anio}`),
    enlaceDoi(a) || el("span", {}, ui(a.simulacion ? "formatoInteractivo" : "formatoPdf")));

const pregunta = (a: Articulo, autor: string, ui: Ui) =>
  el("div", { class: "pregunta", "data-pregunta": a.id },
    el("a", { href: `#articulos/${a.id}` },
      el("span", {}, el("b", {}, t(a.pregunta)), el("span", { class: "titulo-formal" }, t(a.titulo))), miniatura(a)),
    ficha(a, ui),
    el("div", { class: "solo-activa" }, accionesCita(a, autor, ui)));

const cabecera = (ui: Ui) =>
  el("header", {},
    el("h2", {}, el("span", { "data-titulo": "lista" }, ui("articulos")), el("span", { "data-titulo": "investigacion", hidden: true }, ui("operativa"))),
    selectorIdioma(ui));

/* Tras el último artículo se vuelve al primero. Con uno solo no hay siguiente. */
const siguiente = (lista: readonly Articulo[], i: number) => (lista.length > 1 ? lista[(i + 1) % lista.length] : undefined);

export const articulos = (lista: readonly Articulo[], autor: string, ui: Ui) =>
  el("div", { class: "articulos", id: "vista-articulos", hidden: true },
    el("a", { class: "franja oscura", href: "#perfil" }, el("span", {}, ui("portafolio"))),
    el("main", { class: "lector" }, lista.map((a) => lectura(a, autor, ui))),
    el("aside", { class: "lateral" }, cabecera(ui),
      el("nav", { class: "preguntas desplaza" }, lista.map((a) => pregunta(a, autor, ui))),
      lista.map((a, i) => a.investigacion && evidencias(a, a.investigacion, siguiente(lista, i), autor, ui))));

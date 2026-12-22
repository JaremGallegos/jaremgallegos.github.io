/*
 * Investigación operativa: lo que se hizo de verdad, con sus evidencias.
 */
import type { Articulo, Bi, Investigacion } from "../datos/esquemas.ts";
import { el, t } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { accionesCita, enlaceDoi } from "./citas.ts";
import type { Ui } from "./comunes.ts";

const ETAPAS = ["problema", "medicion", "intervencion", "resultado", "lecciones"] as const;
const PUNTOS = [16, 11, 9, 8, 7];

export function investigacion(a: Articulo, v: Investigacion, ui: Ui) {
  const dato = (clave: string, valor: Bi) => el("div", {}, el("dt", {}, ui(clave)), el("dd", {}, t(valor)));
  const medida = (clave: "antes" | "despues") => el("div", {}, el("span", {}, ui(clave)), el("b", {}, v[clave].valor), el("span", {}, v[clave].unidad));
  return el("div", { class: "investigacion", hidden: true },
    el("h1", {}, t(a.titulo)),
    el("dl", {}, dato("entorno", v.entorno), dato("periodo", v.periodo), dato("rol", v.rol), dato("equipos", v.equipos)),
    el("ol", { class: "etapas" },
      ETAPAS.map((k, i) =>
        el("li", {}, el("span", { class: "punto", style: `--tam:${PUNTOS[i]! / 16}rem` }),
          el("div", {}, el("h2", {}, ui(k)), el("p", {}, t(v[k])), k === "resultado" && el("div", { class: "comparacion" }, medida("antes"), medida("despues")))))));
}

const evidencia = (v: Investigacion["evidencias"][number]) =>
  el(v.archivo ? "a" : "div", { class: "evidencia", ...(v.archivo && { href: v.archivo, download: true }) }, el("i", {}, icono(v.icono)),
    el("span", {}, el("b", {}, t(v.nombre)), el("span", { class: "suave" }, t(v.detalle))), v.archivo && icono("descargar"));

const enlaceSiguiente = (a: Articulo, ui: Ui) =>
  el("a", { class: "evidencia siguiente", href: `#articulos/${a.id}` },
    el("span", {}, el("span", { class: "suave" }, ui("siguienteArticulo")), el("b", {}, t(a.pregunta))), icono("derecha"));

export const evidencias = (a: Articulo, v: Investigacion, siguiente: Articulo | undefined, autor: string, ui: Ui) =>
  el("div", { class: "evidencias", "data-evidencias": a.id, hidden: true },
    el("p", { class: "gran-pregunta" }, t(a.pregunta)), enlaceDoi(a), accionesCita(a, autor, ui),
    el("h3", {}, ui("evidencias")), v.evidencias.map(evidencia), siguiente && enlaceSiguiente(siguiente, ui));

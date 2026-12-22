/*
 * Columna del perfil.
 */
import type { Estudio, Perfil } from "../datos/esquemas.ts";
import { IDIOMAS } from "../nucleo/bi.ts";
import { clases, el, t } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { conIcono, externo, selectorIdioma, type Ui } from "./comunes.ts";

/* Tamaño del punto de cada estudio. Del sexto en adelante todos miden lo mismo. */
const PUNTOS = [14, 9, 7, 6, 5];
const PUNTO_MINIMO = 4;

export function perfil(p: Perfil, estudios: readonly Estudio[], ui: Ui) {
  return el("section", { class: "columna perfil", id: "perfil" },
    el("div", { class: "foto" },
      el("button", { type: "button", "aria-pressed": "false", "data-foto": "" },
        el("img", { src: p.foto.archivo, alt: `${p.nombre} ${p.apellido}`, width: 992, height: 804 }),
        el("span", { class: "mensaje" }, t(p.mensajeFoto))),
      selectorIdioma(ui)),
    el("h1", {}, p.nombre, el("br"), p.apellido),
    el("p", { class: "cargo suave" }, t(p.cargo)),
    el("ul", { class: "certificaciones" },
      p.certificaciones.map((c, i) => el("li", { class: clases(c.destacada && "destacada", i < 2 && "con-color") }, icono(c.icono), c.nombre))),
    el("ol", { class: "estudios desplaza", tabindex: 0 },
      estudios.map((e, i) =>
        el("li", {},
          el("span", { class: "punto", style: `--tam:${(PUNTOS[i] ?? PUNTO_MINIMO) / 16}rem` }),
          el("div", {},
            el("div", { class: "titulo" }, t(e.titulo)),
            el("div", { class: "dato suave" }, el("span", {}, [e.lugar, e.promedio].filter(Boolean).join(", ")), e.periodo && el("span", {}, t(e.periodo))))))),
    el("div", { class: "acciones" },
      p.cv
        ? IDIOMAS.map((l) => el("a", { class: "boton", lang: l, href: p.cv![l], download: true }, l === "es" ? "Descargar CV" : "Download CV"))
        : el("button", { type: "button", class: "boton", "data-imprimir": "cv" }, ui("descargarCv")),
      el("div", { class: "contacto suave" },
        conIcono("a", { href: `mailto:${p.correo}`, class: "correo" }, "correo", p.correo),
        conIcono("a", { href: p.linkedin, ...externo }, "enlace", "LinkedIn"),
        conIcono("a", { href: p.github, ...externo }, "codigo", "GitHub"))));
}

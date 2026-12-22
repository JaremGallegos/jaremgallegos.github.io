/*
 * Columna del perfil.
 */
import type { Estudio, Perfil } from "../datos/esquemas.ts";
import { clases, el, t } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import { marca } from "../nucleo/marcas.ts";
import { rutaCv } from "../pdf/rutas.ts";
import { conIcono, descargas, externo, selectorIdioma, type Ui } from "./comunes.ts";

/* Tamaño del punto de cada estudio. Del sexto en adelante todos miden lo mismo. */
const PUNTOS = [14, 9, 7, 6, 5];
const PUNTO_MINIMO = 4;

type Certificacion = Perfil["certificaciones"][number];

const red = (nombre: string, href: string) =>
  el("a", { class: "red", href, ...externo }, marca(nombre), el("span", { class: "oculto" }, nombre));

/* Con imagen oficial se ve la insignia y enlaza a su verificación. Sin ella, el nombre con un icono nuestro. */
const insignias = (lista: readonly Certificacion[]) => {
  const conImagen = lista.flatMap((c) => (c.insignia ? [{ nombre: c.nombre, ...c.insignia }] : []));
  return conImagen.length > 0 && el("ul", { class: "insignias" },
    conImagen.map((c) => el("li", {}, el("a", { href: c.enlace, title: c.nombre, ...externo }, el("img", { src: c.imagen, alt: c.nombre, loading: "lazy" })))));
};
const certificaciones = (lista: readonly Certificacion[]) => {
  const sinImagen = lista.filter((c) => !c.insignia);
  return sinImagen.length > 0 && el("ul", { class: "certificaciones" },
    sinImagen.map((c, i) => el("li", { class: clases(c.destacada && "destacada", i < 2 && "con-color") }, icono(c.icono), c.nombre)));
};

export function perfil(p: Perfil, estudios: readonly Estudio[], ui: Ui) {
  return el("section", { class: "columna perfil", id: "perfil" },
    el("div", { class: "foto" },
      el("button", { type: "button", "aria-pressed": "false", "data-foto": "" },
        el("img", { src: p.foto.archivo, alt: `${p.nombre} ${p.apellido}`, width: 992, height: 804 }),
        el("span", { class: "mensaje" }, t(p.mensajeFoto))),
      selectorIdioma(ui)),
    el("h1", {}, p.nombre, el("br"), p.apellido),
    el("p", { class: "cargo suave" }, t(p.cargo)),
    insignias(p.certificaciones), certificaciones(p.certificaciones),
    el("ol", { class: "estudios desplaza", tabindex: 0 },
      estudios.map((e, i) =>
        el("li", {},
          el("span", { class: "punto", style: `--tam:${(PUNTOS[i] ?? PUNTO_MINIMO) / 16}rem` }),
          el("div", {},
            el("div", { class: "titulo" }, t(e.titulo)),
            el("div", { class: "dato suave" }, el("span", {}, [e.lugar, e.promedio].filter(Boolean).join(", ")), e.periodo && el("span", {}, t(e.periodo))))))),
    el("div", { class: "acciones" },
      descargas("boton", ui("descargarCv"), (l) => rutaCv(p, l)),
      el("div", { class: "contacto suave" },
        conIcono("a", { href: `mailto:${p.correo}`, class: "correo" }, "correo", p.correo),
        red("LinkedIn", p.linkedin), red("GitHub", p.github))));
}

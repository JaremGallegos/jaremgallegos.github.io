/*
 * Une todas las partes en una sola página.
 *
 * Es el único componente que conoce el contenido completo. Los demás reciben
 * solo lo que dibujan, y así se pueden cambiar sin leer el resto.
 */
import type { Contenido } from "../datos/cargar.ts";
import { bruto, el } from "../nucleo/elementos.ts";
import { color } from "../estilos/tema.ts";
import { icono } from "../nucleo/iconos.ts";
import { articulos } from "./articulos.ts";
import { crearUi, type Ui } from "./comunes.ts";
import { experiencia } from "./experiencia.ts";
import { modal, visorImagen, visorPdf } from "./modal.ts";
import { perfil } from "./perfil.ts";
import { proyectos } from "./proyectos.ts";

const SECCIONES = ["perfil", "experiencia", "proyectos", "articulos"] as const;

/* Textos que el código del navegador escribe dentro de un dibujo y no puede leer de otro lado. */
const TEXTOS_DE_DIBUJO = ["rele", "interruptor", "avisa", "recibe", "sinSenal", "sinRed", "avisosPerdidos"];

export interface Entorno {
  /* Código que corre antes de pintar. */
  inicio: string;
  /* Cambia con cada versión para que nadie se quede con archivos viejos. */
  version: string;
  /* Dirección pública. Vacía al trabajar en tu computadora. */
  url: string;
}

const meta = (property: string, content: string) => el("meta", { property, content });

/*
 * Con datos de ejemplo la página lleva "noindex". No se ve, pero evita que un
 * buscador guarde como tuyo algo que no lo es. Se va solo con el último ejemplo.
 */
const cabeza = ({ perfil: p, ejemplos }: Contenido, nombre: string, { inicio, version, url }: Entorno) =>
  el("head", {},
    el("meta", { charset: "utf-8" }),
    el("meta", { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" }),
    el("title", {}, `${nombre} · ${p.cargo.es}`),
    el("meta", { name: "description", content: `${p.cargo.es}. ${p.mensajeFoto.es}` }),
    el("meta", { name: "theme-color", content: color.fondo }),
    ejemplos.length > 0 && el("meta", { name: "robots", content: "noindex" }),
    meta("og:title", nombre), meta("og:description", p.cargo.es), meta("og:type", "website"),
    url && [meta("og:url", url), meta("og:image", new URL(p.foto.archivo, url).href)],
    el("link", { rel: "icon", href: "icono.svg" }),
    el("link", { rel: "preload", href: "fuentes/archivo.woff2", as: "font", type: "font/woff2", crossorigin: true }),
    el("link", { rel: "stylesheet", href: `estilos.css?v=${version}` }),
    el("script", {}, bruto(inicio)),
    el("script", { src: `sitio.js?v=${version}`, type: "module" }, ""));

const cuerpo = (c: Contenido, nombre: string, ui: Ui) =>
  el("body", { "data-seccion": "perfil" },
    el("div", { class: "portafolio", id: "portafolio" },
      perfil(c.perfil, c.estudios, ui), experiencia(c.experiencia, ui), proyectos(c.proyectos, ui),
      el("a", { class: "franja", href: "#articulos" }, el("span", {}, ui("articulos")))),
    articulos(c.articulos, nombre, ui),
    el("nav", { class: "pestanas" }, SECCIONES.map((s) => el("a", { href: `#${s}`, "data-pestana": s }, icono(s), ui(s)))),
    c.proyectos.map((p) => modal(p, ui)), visorImagen(ui), visorPdf(ui),
    el("div", { id: "textos", hidden: true }, ["copiado", ...TEXTOS_DE_DIBUJO].map((k) => el("span", { "data-texto": k }, ui(k)))));

export function pagina(c: Contenido, entorno: Entorno): string {
  const nombre = `${c.perfil.nombre} ${c.perfil.apellido}`;
  return `<!doctype html>\n${el("html", { lang: "es" }, cabeza(c, nombre, entorno), cuerpo(c, nombre, crearUi(c.interfaz))).html}\n`;
}

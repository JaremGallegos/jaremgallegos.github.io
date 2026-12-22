/*
 * Versión interactiva de un artículo. Los pasos salen escritos de una vez y el
 * navegador solo decide cuál se ve.
 */
import type { Articulo } from "../datos/esquemas.ts";
import { el } from "../nucleo/elementos.ts";
import { icono } from "../nucleo/iconos.ts";
import type { Ui } from "./comunes.ts";

const BOTONES = ["cortar", "buscando", "dosCopias", "continuar", "repetir"];
/* El quinto paso lleva a la investigación. Sin investigación no hay quinto paso. */
const PASO_FINAL = 5;

export function interactivo(a: Articulo, ui: Ui) {
  const pasos = Array.from({ length: a.investigacion ? PASO_FINAL : PASO_FINAL - 1 }, (_, i) => i + 1);
  const paso = (n: number) =>
    el("div", { class: "explica", "data-paso": n, hidden: n > 1 }, el("h2", {}, ui(`paso${n}t`)), el("p", {}, ui(`paso${n}p`)),
      n === PASO_FINAL && el("a", { class: "boton oscuro", href: `#articulos/${a.id}/investigacion` }, ui("verInvestigacion"), icono("derecha")));
  return el("div", { class: "interactivo", "data-cable": "", "data-pasos": pasos.length },
    el("div", { class: "escenario" },
      el("p", { class: "suave aviso" }, ui("camaraLenta")),
      el("svg", { viewBox: "0 10 804 320", "aria-hidden": "true" }),
      el("button", { type: "button", class: "accion-cable" }, BOTONES.map((b) => el("span", { "data-boton": b, hidden: b !== "cortar" }, ui(b))))),
    el("div", { class: "avance", "aria-hidden": "true" }, pasos.map(() => el("i"))),
    el("div", { class: "pasos", "aria-live": "polite" }, pasos.map(paso)));
}

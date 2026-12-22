/*
 * Pone en marcha las simulaciones de los proyectos y las miniaturas.
 * Si el visitante pidió menos movimiento, se quedan en su portada.
 */
import type { Bi } from "../nucleo/bi.ts";
import { simulaciones, type NombreSimulacion } from "../simulaciones/indice.ts";
import { miniaturas, type Miniatura } from "../simulaciones/miniaturas.ts";
import type { Cuadro, Simulacion } from "../simulaciones/trazos.ts";
import { animar } from "./reloj.ts";
import { idioma, quieto, uno, varios } from "./util.ts";

const poner = (el: Element | null, texto: Bi | undefined) => {
  const valor = texto?.[idioma()] ?? "";
  if (el && el.textContent !== valor) el.textContent = valor;
};

export const simulacionDe = (escena: HTMLElement): Simulacion => simulaciones[escena.dataset["simulacion"] as NombreSimulacion];

export function pintar(escena: HTMLElement, c: Cuadro): void {
  uno<SVGElement>("svg", escena)!.innerHTML = c.svg;
  poner(uno("[data-fase] b", escena), c.fase);
  poner(uno("[data-fase] .suave", escena), c.nota);
  const estado = uno("[data-estado]", escena);
  poner(estado, c.estado);
  estado?.classList.toggle("alerta", !!c.alerta);
}

function enBucle(escena: HTMLElement): void {
  const sim = simulacionDe(escena);
  let t = 0;
  const mover = (dt: number) => {
    t = (t + dt) % sim.duracion;
    pintar(escena, sim.dibujar(quieto.matches ? sim.portada : t));
  };
  mover(0);
  animar(escena, mover);
}

function miniatura(svg: SVGElement): void {
  const dibujar = miniaturas[svg.dataset["miniatura"] as Miniatura];
  let t = 0;
  animar(svg, (dt) => {
    if (!quieto.matches) svg.innerHTML = dibujar((t += dt));
  });
}

export function iniciarEscenas(): void {
  varios("[data-simulacion]:not([data-reproductor])").forEach(enBucle);
  varios<SVGElement>("[data-miniatura]").forEach(miniatura);
}

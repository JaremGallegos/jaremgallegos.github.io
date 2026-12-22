/*
 * Contrato y piezas de las simulaciones.
 *
 * Una simulación es una función pura: mismos segundos, mismo dibujo. No guarda
 * estado ni conoce la página. Gracias a eso se puede pausar, adelantar y
 * generar su portada sin un navegador.
 */
import type { Bi } from "../nucleo/bi.ts";

export const COLOR = { naranja: "#f08a2c", rojo: "#ff6166", claro: "#e9eaec", linea: "#5a5f69", apagado: "#33373f", fondo: "#131519", luz: "#ffc46b", gris: "#8d929b" };
export type Punto = readonly [number, number];
export interface Cuadro {
  svg: string;
  fase: Bi;
  nota: Bi;
  estado?: Bi;
  alerta?: boolean;
}
export interface Simulacion {
  duracion: number;
  /* Instante que se muestra cuando no hay animación: elige el que cuente la historia. */
  portada: number;
  dibujar(segundos: number): Cuadro;
}

export const limitar = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
export const suave = (v: number) => ((u) => u * u * (3 - 2 * u))(limitar(v));
export const trazo = (p: readonly Punto[]) => `M${p.map(([x, y]) => `${x} ${y}`).join("L")}`;
const tramo = (a: Punto, b: Punto) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const largo = (p: readonly Punto[]) => p.slice(1).reduce((s, b, i) => s + tramo(p[i]!, b), 0);

/* Posición sobre un camino tras recorrer cierta distancia. Pasado el final, se queda en el final. */
export function en(p: readonly Punto[], distancia: number): Punto {
  let d = distancia;
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1]!, b = p[i]!, l = tramo(a, b);
    if (d <= l) return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l];
    d -= l;
  }
  return p.at(-1)!;
}
export const punto = ([x, y]: Punto, r = 3.6, color = COLOR.naranja, opacidad = 1) =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}" opacity="${opacidad.toFixed(2)}"/>`;
export const camino = (p: readonly Punto[], color = COLOR.linea, extra = "") =>
  `<path d="${trazo(p)}" fill="none" stroke="${color}" stroke-width="2" ${extra}/>`;
export const corte = (x: number, y: number, escala = 1) =>
  `<g transform="translate(${x} ${y}) scale(${escala.toFixed(2)})"><path d="M-6-6L6 6M6-6L-6 6" stroke="${COLOR.rojo}" stroke-width="3" stroke-linecap="round"/></g>`;
export const equipo = (x: number, y: number, vivo = true, opacidad = 1) =>
  `<g opacity="${opacidad.toFixed(2)}"><rect x="${x - 15}" y="${y - 13}" width="30" height="26" rx="3" fill="${COLOR.fondo}" stroke="${vivo ? "#b9bdc4" : COLOR.rojo}" stroke-width="1.5"/><path d="M${x - 9} ${y - 5}h11M${x - 9} ${y + 1}h11" stroke="${COLOR.gris}" stroke-width="1.5"/><circle cx="${x + 8}" cy="${y + 6}" r="2" fill="${vivo ? COLOR.naranja : COLOR.rojo}"/></g>`;
/* Puntos que avanzan sin parar por un camino. */
export function flujo(p: readonly Punto[], t: number, { velocidad = 130, separacion = 46, color = COLOR.naranja, hasta = largo(p), desde = 0 } = {}): string {
  let s = "";
  for (let d = desde + ((t * velocidad) % separacion); d < hasta; d += separacion) s += punto(en(p, d), 3.6, color);
  return s;
}

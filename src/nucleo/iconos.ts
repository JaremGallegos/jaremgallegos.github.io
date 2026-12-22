/*
 * Iconos del sitio, todos sobre una cuadrícula de 16 x 16.
 *
 * LINEA son trazos simples. RELLENO son dibujos con más de una pieza.
 * No hay logotipos de marcas y no debe haberlos: no son nuestros.
 */
import { bruto, type Nodo } from "./elementos.ts";

const LINEA = {
  agrandar: "M9.500 2H14v4.500M6.500 14H2V9.500M14 2L9.500 6.500M2 14l4.500-4.500",
  descargar: "M8 2v8M4.500 7L8 10.500 11.500 7M2.500 13.500h11",
  copiar: "M5.500 5.500h8v8h-8zM10.500 5.500v-3h-8v8h3",
  citar: "M3 4h4v4c0 2.500-1.500 3.500-3 4M9.500 4h4v4c0 2.500-1.500 3.500-3 4",
  cerrar: "M3 3l10 10M13 3L3 13",
  derecha: "M2 8h11.500M9 3.500L13.500 8 9 12.500",
  izquierda: "M14 8H2.500M7 3.500L2.500 8 7 12.500",
  abajo: "M3 5.500l5 5 5-5",
  entrar: "M6 3l5 5-5 5",
  correo: "M1.500 3.500h13v9h-13zM1.500 4l6.500 5 6.500-5",
  perfil: "M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2.500 14.500c0-3 2.500-4.500 5.500-4.500s5.500 1.500 5.500 4.500",
  experiencia: "M2 5h12v8.500H2zM5.500 5V2.500h5V5",
  proyectos: "M2 2.500h12v9H2zM5.500 14h5M6.800 5l3.200 2-3.200 2z",
  articulos: "M3 1.500h10v13H3zM5.500 5h5M5.500 8h5M5.500 11h3",
  camara: "M2 4h3l1.500-2h3L11 4h3v9H2zM8 6a2.500 2.500 0 1 0 .01 0",
  barras: "M2 2v12h12M5 11V8M8.500 11V5M12 11V7",
  pulso: "M1.500 8h3l2-5 3 10 2-5h3",
  servidor: "M2 2h12v5H2zM2 9h12v5H2zM4.500 4.500h2M4.500 11.500h2",
  terminal: "M1.500 2.500h13v11h-13zM4 6l2 2-2 2M8 10.500h4",
  nube: "M4.500 13a3.300 3.300 0 0 1-.3-6.500 4.200 4.200 0 0 1 8 .8A2.900 2.900 0 0 1 12 13z",
  codigo: "M5 4L1.500 8 5 12M11 4l3.500 4L11 12",
};
const RELLENO = {
  escudo:
    '<path d="M8 1.200l5.500 2v4.300c0 3.500-2.300 5.900-5.500 7.300-3.200-1.400-5.500-3.800-5.500-7.300V3.200z" fill="currentColor"/><path d="M5.300 8l2 2 3.400-4" fill="none" stroke="#131519" stroke-width="1.6"/>',
  medalla:
    '<circle cx="8" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5.500 9.500L4.500 15 8 13l3.500 2-1-5.500" fill="currentColor"/>',
  cubo:
    '<path d="M8 1l6 3.500v7L8 15l-6-3.500v-7z" fill="currentColor"/><path d="M2.500 4.800L8 8l5.500-3.200M8 8v6.500" stroke="#131519" stroke-width="1.300" fill="none"/>',
  play: '<path d="M4 1.500l10 6.500-10 6.500z" fill="currentColor"/>',
  pausa: '<path d="M3.500 2h3v12h-3zM9.500 2h3v12h-3z" fill="currentColor"/>',
  enlace: '<path d="M6.500 9.500l3-3M7 4.500l1.500-1.500a3 3 0 0 1 4.500 4.500L11.500 9M9 11.500L7.500 13A3 3 0 0 1 3 8.500L4.500 7" fill="none" stroke="currentColor" stroke-width="1.500"/>',
};
const trazo = (d: string) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
const deLinea = Object.fromEntries(Object.entries(LINEA).map(([nombre, d]) => [nombre, trazo(d)])) as Record<keyof typeof LINEA, string>;

export const iconos = { ...deLinea, ...RELLENO };
export type Icono = keyof typeof iconos;

export const icono = (nombre: Icono, clase = "icono"): Nodo =>
  bruto(`<svg class="${clase}" viewBox="0 0 16 16" aria-hidden="true">${iconos[nombre]}</svg>`);

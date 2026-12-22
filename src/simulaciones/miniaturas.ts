/*
 * Dibujos pequeños: los animados son de los artículos, los fijos de los documentos.
 */
import { camino, COLOR, suave, type Punto } from "./trazos.ts";

const caja = (x: number) => `<rect x="${x}" y="26" width="26" height="26" rx="3" fill="none" stroke="${COLOR.claro}" stroke-width="2"/>`;
const circulo = (x: number, y: number, r: number, c: string) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;

export const miniaturas = {
  cable(t: number) {
    const x = 12 + ((t * 40) % 40);
    return camino([[12, 39], [92, 39]]) + circulo(x, 39, 5, COLOR.naranja) + `<path d="M52 31l12 16M64 31L52 47" stroke="${COLOR.rojo}" stroke-width="3" stroke-linecap="round"/>`;
  },
  intruso(t: number) {
    const paso = [0, 1, 6, 7, 12, 13, 8, 9][Math.floor(t / 0.6) % 8];
    return Array.from({ length: 15 }, (_, n) => circulo(20 + (n % 5) * 16, 19 + Math.floor(n / 5) * 20, n === paso ? 5 : 3.2, n === paso ? COLOR.rojo : "#6f747d")).join("");
  },
  salto(t: number) {
    const u = suave((((t / 2.4) % 1) - 0.2) / 0.5);
    return caja(14) + caja(64) + `<path d="M52 14v50" stroke="#6f747d" stroke-width="2" stroke-dasharray="4 4"/>` + circulo(28 + 48 * u, 39 - 22 * Math.sin(Math.PI * u), 4.5, COLOR.naranja);
  },
  vibracion(t: number) {
    const u = (t / 3.65) % 1, p: Punto[] = [];
    for (let x = 12; x < 93 && (x - 12) / 80 <= Math.max(0.05, u * 1.25); x += 2) p.push([x, 39 - (3 + 22 * ((x - 12) / 80) ** 3) * Math.sin(x * 0.55)]);
    return camino(p, u > 0.62 ? COLOR.rojo : COLOR.claro);
  },
  engranaje(t: number) {
    const u = (t / 2.92) % 1;
    return `<g transform="rotate(${((t * 200) % 360).toFixed(0)} 52 32)"><circle cx="52" cy="32" r="16" fill="none" stroke="${COLOR.claro}" stroke-width="5" stroke-dasharray="7.5 5.066"/></g><circle cx="52" cy="32" r="11" fill="none" stroke="${COLOR.claro}" stroke-width="2"/><path d="M22 64h60" stroke="${COLOR.apagado}" stroke-width="4"/><path d="M22 64h${(60 * u).toFixed(0)}" stroke="${COLOR.naranja}" stroke-width="4"/>`;
  },
} satisfies Record<string, (t: number) => string>;
export type Miniatura = keyof typeof miniaturas;
export const PORTADA_MINIATURA = 2.4;

const linea = (d: string, c = COLOR.claro) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2"/>`;
export const documentos = {
  video: `<circle cx="52" cy="39" r="19" fill="${COLOR.naranja}"/><path d="M46 29.500l16 9.500-16 9.500z" fill="${COLOR.fondo}"/>`,
  anillo:
    linea("M52 24V32H28V44M52 32H76V44", COLOR.gris) +
    ([[40, 12, COLOR.claro], [16, 44, COLOR.naranja], [64, 44, COLOR.claro]] as const).map(([x, y, c]) => `<rect x="${x}" y="${y}" width="24" height="14" rx="2" fill="${COLOR.fondo}" stroke="${c}" stroke-width="2"/>`).join(""),
  flujo: linea("M16 28H84M76 20l9 8-9 8", COLOR.naranja) + linea("M88 52H20M28 44l-9 8 9 8"),
  pdf: linea("M34 12h24l12 12v42H34zM58 12v12h12") + linea("M42 36h20M42 45h20M42 54h12", COLOR.gris),
  codigo: linea("M38 24L22 39l16 15M66 24l16 15-16 15") + linea("M57 20L47 58", COLOR.naranja),
};

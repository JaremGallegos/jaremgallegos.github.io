/*
 * Diagramas fijos de los proyectos. Cada uno trae su encuadre y su dibujo.
 * Para añadir uno, dibújalo y ponlo en el registro del final.
 */
import type { Bi } from "../nucleo/bi.ts";
import { camino, COLOR, type Punto } from "./trazos.ts";

const texto = (x: number, y: number, b: Bi, tam: number, color = COLOR.claro, peso = 600) =>
  (["es", "en"] as const).map((l) => `<text lang="${l}" x="${x}" y="${y}" text-anchor="middle" font-size="${tam}" font-weight="${peso}" fill="${color}">${b[l]}</text>`).join("");
const igual = (s: string): Bi => ({ es: s, en: s });
const caja = (x: number, y: number, ancho: number, nombre: Bi, nota: Bi, c = COLOR.claro) =>
  `<rect x="${x - ancho / 2}" y="${y - 27}" width="${ancho}" height="54" rx="4" fill="${COLOR.fondo}" stroke="${c}" stroke-width="1.5"/>` + texto(x, y - 3, nombre, 15) + texto(x, y + 15, nota, 12.5, "#9a9fa8", 400);

/*
 * Los 48 relés se reparten solo por la parte visible del anillo. Repartirlos
 * por igual es más corto y está mal: ocho quedan debajo de las cajas y el
 * diagrama dice 48 mientras enseña 40.
 */
function anillo(): string {
  let s = "";
  for (const [x, c, l] of [[250, COLOR.naranja, -1], [670, "#9a9fa8", 1]] as const) s += camino([[460 + l * 50, 85], [460 + l * 50, 115], [x, 115], [x, 330]], c);
  s += `<ellipse cx="460" cy="430" rx="300" ry="122" fill="none" stroke="#6f747d" stroke-width="2"/>`;
  const libres = Array.from({ length: 3600 }, (_, j) => (2 * Math.PI * j) / 3600)
    .map((a): Punto => [460 + 300 * Math.cos(a), 430 + 122 * Math.sin(a)])
    .filter(([x, y]) => ![250, 670].some((c) => Math.abs(x - c) < 76 && Math.abs(y - 342) < 38));
  for (let i = 0; i < 48; i++) {
    const [x, y] = libres[Math.floor(((i + 0.5) * libres.length) / 48)]!;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${COLOR.claro}"/>`;
  }
  s += caja(460, 72, 190, { es: "Centro de control", en: "Control center" }, igual("SCADA"));
  s += caja(250, 200, 150, igual("LAN A"), { es: "Red PRP", en: "PRP network" }, COLOR.naranja) + caja(670, 200, 150, igual("LAN B"), { es: "Red PRP", en: "PRP network" });
  s += caja(250, 342, 130, igual("RedBox A"), { es: "PRP a HSR", en: "PRP to HSR" }, COLOR.naranja) + caja(670, 342, 130, igual("RedBox B"), { es: "PRP a HSR", en: "PRP to HSR" });
  return s + texto(460, 432, { es: "Anillo HSR", en: "HSR ring" }, 26) + texto(460, 457, { es: "48 relés, dos caminos simultáneos", en: "48 relays, two simultaneous paths" }, 15, "#9a9fa8", 400);
}

function flujo(): string {
  let s = camino([[190, 300], [300, 300], [300, 190], [620, 190], [620, 300], [730, 300]], COLOR.naranja) + camino([[300, 300], [300, 410], [620, 410], [620, 300]], "#9a9fa8");
  s += caja(150, 300, 150, { es: "Relé", en: "Relay" }, { es: "Envía dos copias", en: "Sends two copies" });
  s += caja(460, 190, 170, { es: "Copia 1", en: "Copy 1" }, igual("LAN A"), COLOR.naranja) + caja(460, 410, 170, { es: "Copia 2", en: "Copy 2" }, igual("LAN B"));
  s += caja(780, 300, 170, { es: "Interruptor", en: "Breaker" }, { es: "Usa la primera", en: "Uses the first" });
  return s;
}
export const diagramas = { anillo: { ventana: "140 36 640 526", dibujo: anillo() }, flujo: { ventana: "50 110 830 380", dibujo: flujo() } };

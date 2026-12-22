/*
 * La frontera deja pasar lo autorizado y detiene el resto.
 * Los puntos rojos llegan al muro y ahí se quedan: ninguno cruza, nunca.
 */
import { camino, COLOR, equipo, flujo, punto, type Punto, type Simulacion } from "./trazos.ts";

const IT: Punto[] = [[80, 84], [80, 134], [80, 184]];
const OT: Punto[] = [[480, 84], [480, 134], [480, 184]];
const PASO: Punto[] = [[80, 134], [270, 134], [390, 134], [480, 134]];

export const dmz: Simulacion = {
  duracion: 6,
  portada: 2.2,
  dibujar(t) {
    let s = "";
    for (const y of [84, 184]) s += camino([[80, y], [258, y]], COLOR.apagado) + camino([[302, y], [480, y]], COLOR.apagado);
    s += camino(PASO) + flujo(PASO, t);
    s += camino([[480, 84], [480, 184]]) + camino([[80, 84], [80, 184]]);
    for (const [y, desfase] of [[84, 0], [184, 1.5]] as const) {
      const u = (t + desfase) % 3, d = 80 + u * 120;
      if (d < 254) s += punto([d, y], 4.5, COLOR.rojo);
      else if (u < 2) {
        const f = (u - 1.45) / 0.55;
        s += `<circle cx="256" cy="${y}" r="${(4 + f * 16).toFixed(1)}" fill="none" stroke="${COLOR.rojo}" stroke-width="2" opacity="${Math.max(0, 1 - f).toFixed(2)}"/>`;
      }
    }
    for (const [y, alto] of [[58, 60], [150, 60]] as const) s += `<rect x="260" y="${y}" width="40" height="${alto}" rx="3" fill="${COLOR.fondo}" stroke="${COLOR.claro}" stroke-width="1.8"/><path d="M260 ${y + 20}h40M260 ${y + 40}h40M280 ${y}v20M270 ${y + 20}v20M290 ${y + 20}v20M280 ${y + 40}v20" stroke="#6f747d" stroke-width="1.4"/>`;
    [...IT, ...OT].forEach(([x, y]) => (s += equipo(x, y)));
    return {
      svg: s,
      fase: { es: "Frontera IT/OT", en: "IT/OT boundary" },
      nota: { es: "una sola puerta", en: "a single door" },
      estado: { es: "Tráfico lateral bloqueado", en: "Lateral traffic blocked" },
    };
  },
};

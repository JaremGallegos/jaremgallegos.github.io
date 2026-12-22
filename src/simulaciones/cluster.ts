/*
 * Tres nodos sin internet: cae uno y los otros dos sostienen la planta.
 * El tanque echa humo todo el tiempo. Si se detiene, el dibujo miente.
 */
import { camino, COLOR, corte, equipo, flujo, suave, type Punto, type Simulacion } from "./trazos.ts";

const NODOS: Punto[] = [[250, 84], [190, 180], [310, 180]];
const PLANTA: Punto = [452, 134];
const [CAE, VUELVE] = [2.6, 7];

export const cluster: Simulacion = {
  duracion: 9,
  portada: 4.6,
  dibujar(t) {
    const caido = t >= CAE && t < VUELVE;
    let s = `<rect x="138" y="52" width="224" height="164" rx="6" fill="none" stroke="#6f747d" stroke-width="1.5" stroke-dasharray="5 6"/>`;
    s += camino([[70, 134], [138, 134]], COLOR.apagado, 'stroke-dasharray="4 6"') + corte(104, 134, 0.8);
    s += `<path d="M40 144a11 11 0 0 1-1-22 14 14 0 0 1 27 3 9.500 9.500 0 0 1-1 19z" fill="none" stroke="#6f747d" stroke-width="1.6"/>`;
    NODOS.forEach((a, i) => {
      const b = NODOS[(i + 1) % 3]!, toca = caido && (i === 0 || (i + 1) % 3 === 0);
      s += camino([a, b], toca ? COLOR.apagado : COLOR.linea);
      if (!toca) s += flujo([a, b], t, { velocidad: 60, separacion: 38 });
    });
    const origen = caido ? NODOS[2]! : NODOS[0]!;
    const salida: Punto[] = [origen, [400, origen[1]], [400, 134], PLANTA];
    s += camino(salida) + flujo(salida, t);
    NODOS.forEach(([x, y], i) => (s += equipo(x, y, !(caido && i === 0))));
    if (caido) s += corte(NODOS[0]![0] + 22, NODOS[0]![1] - 16, 1 + 0.3 * (1 - suave((t - CAE) / 0.4)));
    s += `<path d="M452 212V120h40v92M492 212v-60h44v60M462 120V84h14v36" fill="${COLOR.fondo}" stroke="#b9bdc4" stroke-width="1.6"/><path d="M500 164h28M500 178h28M460 136h24" stroke="${COLOR.luz}" stroke-width="4"/>`;
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.4 + i / 3) % 1;
      s += `<circle cx="${469 + u * 14}" cy="${78 - u * 26}" r="${3 + u * 6}" fill="#6f747d" opacity="${(0.6 * (1 - u)).toFixed(2)}"/>`;
    }
    return {
      svg: s,
      fase: { es: "Aislado", en: "Isolated" },
      nota: { es: "sin salida a internet", en: "no internet access" },
      estado: caido ? { es: "Cae un nodo, la planta sigue", en: "A node fails, the plant keeps going" } : { es: "Tres copias de los datos", en: "Three copies of the data" },
    };
  },
};

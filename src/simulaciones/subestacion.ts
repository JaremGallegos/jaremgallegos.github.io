/*
 * Antes: un corte apaga la ciudad. Después: el anillo la mantiene encendida.
 *
 * El corte ocurre en el mismo punto las dos veces. Es toda la gracia: lo que
 * cambia es la red, no la falla.
 */
import { camino, COLOR, corte, en, equipo, largo, limitar, punto, trazo, type Punto, type Simulacion } from "./trazos.ts";

const [ARRIBA, ABAJO, X_CORTE, VELOCIDAD, CADA] = [92, 176, 321, 130, 46];
const ruta = (y: number): Punto[] => [[86, 134], [138, 134], [138, y], [404, y], [404, 134], [446, 134]];
const A = ruta(ARRIBA), B = ruta(ABAJO);
const HASTA_CORTE = 52 + 42 + (X_CORTE - 138);
const [CAE_1, ANILLO, LLEGA, CAE_2] = [1.4, 4.8, 5.3, 6.4];

const TORRE = `<path d="M60 72L36 212M60 72L84 212M60 72V56M38 92h44M32 114h56M52 114l-10 62h36l-10-62M53 114l24 62M67 114l-24 62M42 176l42 36M78 176l-42 36M38 92l22-14 22 14" fill="none" stroke="#b9bdc4" stroke-width="1.8" stroke-linejoin="round"/>`;

function ciudad(encendida: boolean): string {
  let s = "";
  for (const [x, alto] of [[446, 96], [480, 132], [514, 74]] as const) {
    s += `<rect x="${x}" y="${212 - alto}" width="30" height="${alto}" fill="${COLOR.fondo}" stroke="${encendida ? "#b9bdc4" : COLOR.linea}" stroke-width="1.6"/>`;
    for (let j = 0; j < Math.floor((alto - 14) / 18); j++)
      for (let i = 0; i < 2; i++) {
        const luz = encendida && (i * 3 + j * 5 + x) % 4 !== 0;
        s += `<rect x="${x + 6 + i * 11}" y="${221 - alto + j * 18}" width="7" height="9" fill="${luz ? COLOR.luz : "#2a2d33"}"/>`;
      }
  }
  return s;
}

export const subestacion: Simulacion = {
  duracion: 9.8,
  portada: 7.6,
  dibujar(t) {
    const conAnillo = t >= ANILLO, tCorte = conAnillo ? CAE_2 : CAE_1, cortado = t >= tCorte;
    const encendida = conAnillo || t < CAE_1 + 1.4;
    let s = camino(A);
    if (conAnillo) s += `<path d="${trazo(B.slice(1, 5))}" fill="none" stroke="${COLOR.linea}" stroke-width="2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - limitar((t - ANILLO) / 0.6)).toFixed(3)}"/>`;
    if (cortado) s += `<path d="M${X_CORTE - 13} ${ARRIBA}h26" stroke="#171a1e" stroke-width="6"/>`;
    for (const camino_ of t > LLEGA ? [A, B] : [A])
      for (let d = (t * VELOCIDAD) % CADA; d < largo(camino_); d += CADA) {
        const perdido = camino_ === A && cortado && d > HASTA_CORTE - 10 && d - VELOCIDAD * (t - tCorte) < HASTA_CORTE;
        if (perdido || (camino_ === B && d > (t - LLEGA) * VELOCIDAD * 2.2)) continue;
        s += punto(en(camino_, d));
      }
    [171, 271, 371].forEach((x, i) => {
      s += equipo(x, ARRIBA);
      if (conAnillo) s += equipo(x, ABAJO, true, limitar((t - ANILLO - 0.2 - i * 0.12) / 0.35));
    });
    if (cortado) s += corte(X_CORTE, ARRIBA, 1 + 0.25 * Math.max(0, 1 - (t - tCorte) / 0.4));
    s += TORRE + ciudad(encendida) + `<path d="M20 212H548" stroke="#4a4f58" stroke-width="1.5"/>`;
    return {
      svg: s,
      fase: conAnillo ? { es: "Después", en: "After" } : { es: "Antes", en: "Before" },
      nota: conAnillo ? { es: "dos rutas en anillo", en: "two paths in a ring" } : { es: "una sola ruta", en: "a single path" },
      alerta: !conAnillo,
      ...(cortado && {
        estado: conAnillo
          ? { es: "Conmuta en 0 ms, sin corte", en: "Switches in 0 ms, no outage" }
          : encendida ? { es: "Una falla corta la ruta", en: "A fault cuts the path" } : { es: "Todo se apaga", en: "Everything goes dark" },
      }),
    };
  },
};

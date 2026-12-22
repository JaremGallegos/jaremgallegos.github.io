/*
 * Todos los caminos trabajan a la vez. Al caer un equipo central, el otro
 * lleva más tráfico: por eso los puntos van más juntos y más rápido.
 */
import { camino, COLOR, corte, equipo, flujo, type Punto, type Simulacion } from "./trazos.ts";

const CENTRO: Punto[] = [[190, 80], [370, 80]];
const HOJAS: Punto[] = [[80, 184], [213, 184], [347, 184], [480, 184]];
const [CAE, VUELVE] = [3, 6.6];

export const fabric: Simulacion = {
  duracion: 8,
  portada: 4.6,
  dibujar(t) {
    const caido = t >= CAE && t < VUELVE;
    let s = "";
    CENTRO.forEach((c, i) => {
      const muerto = caido && i === 0;
      for (const h of HOJAS) s += camino([h, c], muerto ? COLOR.apagado : COLOR.linea);
      if (!muerto)
        HOJAS.forEach((h, j) => (s += flujo(j % 2 === i % 2 ? [h, c] : [c, h], t + j * 0.13, { velocidad: caido ? 170 : 110, separacion: caido ? 44 : 60 })));
    });
    CENTRO.forEach(([x, y], i) => (s += equipo(x, y, !(caido && i === 0))));
    for (const [x, y] of HOJAS) s += equipo(x, y);
    if (caido) s += corte(212, 64);
    return {
      svg: s,
      fase: { es: "Spine-Leaf", en: "Spine-Leaf" },
      nota: { es: "todos conectados con todos", en: "everything connected" },
      estado: caido ? { es: "Cae un equipo, sigue el tráfico", en: "A device fails, traffic continues" } : { es: "Dos caminos activos", en: "Two active paths" },
    };
  },
};

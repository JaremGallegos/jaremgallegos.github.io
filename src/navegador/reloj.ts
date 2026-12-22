/*
 * El único reloj del sitio.
 *
 * Mueve solo lo que se ve. Una animación fuera de pantalla gasta batería para
 * nadie, y varios relojes hacen lo mismo peor.
 */
export type Tarea = (dt: number) => void;

/* Unos 30 cuadros por segundo. Para puntos que caminan sobra. */
const CUADRO = 0.03;
/* Al volver a la pestaña pueden haber pasado minutos: no se recuperan de golpe. */
const SALTO_MAXIMO = 0.1;

const tareas = new Map<Element, Tarea>();
const visibles = new Set<Element>();
const vigia = new IntersectionObserver((cambios) => {
  for (const c of cambios) c.isIntersecting ? visibles.add(c.target) : visibles.delete(c.target);
});

export function animar(el: Element, tarea: Tarea): void {
  tareas.set(el, tarea);
  vigia.observe(el);
}

let anterior = 0;
function latido(ahora: number): void {
  const dt = (ahora - anterior) / 1000;
  if (dt >= CUADRO) {
    anterior = ahora;
    for (const el of visibles) tareas.get(el)?.(Math.min(dt, SALTO_MAXIMO));
  }
  requestAnimationFrame(latido);
}
export const iniciarReloj = () => void requestAnimationFrame(latido);

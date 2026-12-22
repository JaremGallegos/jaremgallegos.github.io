/*
 * Desvanece el borde de las listas solo del lado donde queda contenido.
 *
 * Es la única pista de que hay más, porque la barra está oculta a propósito.
 * Si lo quitas, nadie sabrá que la lista sigue.
 */
import { varios } from "./util.ts";

const ARRIBA = 28;
const ABAJO = 36;

function medir(lista: HTMLElement): void {
  const resto = lista.scrollHeight - lista.clientHeight - lista.scrollTop - 1;
  lista.style.setProperty("--arriba", `${Math.min(ARRIBA, lista.scrollTop)}px`);
  lista.style.setProperty("--abajo", `${Math.max(0, Math.min(ABAJO, resto))}px`);
}

export function iniciarDesvanecido(): void {
  const vigia = new ResizeObserver((cambios) => cambios.forEach((c) => medir(c.target as HTMLElement)));
  for (const lista of varios(".desplaza")) {
    lista.addEventListener("scroll", () => medir(lista), { passive: true });
    vigia.observe(lista);
  }
}

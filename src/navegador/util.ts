/*
 * Atajos para buscar y escuchar elementos. Nada de lógica del sitio aquí: un
 * archivo "util" que la acepta termina siendo un basurero.
 */
import type { Idioma } from "../nucleo/bi.ts";
import { MOVIL } from "../estilos/tema.ts";

export const uno = <T extends Element = HTMLElement>(s: string, de: ParentNode = document) => de.querySelector<T>(s);
export const varios = <T extends Element = HTMLElement>(s: string, de: ParentNode = document) => [...de.querySelectorAll<T>(s)];

export const idioma = (): Idioma => (document.documentElement.lang === "en" ? "en" : "es");
export const quieto = matchMedia("(prefers-reduced-motion: reduce)");
export const movil = matchMedia(MOVIL);

/* Un solo oyente por selector: sirve también para elementos que aparezcan después. */
export const alPulsar = (selector: string, hacer: (el: HTMLElement, ev: MouseEvent) => void) =>
  document.addEventListener("click", (ev) => {
    const el = (ev.target as Element).closest<HTMLElement>(selector);
    if (el) hacer(el, ev);
  });

/* Marca con aria-pressed el botón elegido de un grupo. Los estilos leen eso mismo. */
export const marcar = (botones: readonly HTMLElement[], elegido: (b: HTMLElement) => boolean) => {
  for (const b of botones) b.setAttribute("aria-pressed", String(elegido(b)));
};

/* Texto de un elemento en el idioma visible. */
export const textoDe = (el: Element) => (uno(`[lang="${idioma()}"]`, el) ?? el).textContent ?? "";
/* Texto de interfaz.yaml que la página deja escrito para el navegador. */
export const texto = (clave: string) => {
  const el = uno(`#textos [data-texto="${clave}"]`);
  return el ? textoDe(el) : "";
};

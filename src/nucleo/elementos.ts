/*
 * Crea la página desde TypeScript.
 *
 * Todo texto se escapa al entrar. La única puerta sin escapar es bruto(), y
 * solo acepta dibujos nuestros y Markdown del propio repositorio. Si alguna
 * vez le pasas algo que escribió un visitante, abriste un agujero.
 */
import type { Bi } from "./bi.ts";

export class Nodo {
  readonly html: string;
  constructor(html: string) {
    this.html = html;
  }
}
export type Hijo = Nodo | string | number | false | null | undefined | Hijo[];
type Atributos = Record<string, string | number | boolean | null | undefined>;

const escapar = (t: string) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const VACIOS = new Set(["img", "meta", "link", "br"]);

const unir = (h: Hijo): string =>
  Array.isArray(h) ? h.map(unir).join("") : h instanceof Nodo ? h.html : h === false || h == null ? "" : escapar(String(h));

/*
 * el("p", { class: "nota" }, "hola")
 *
 * Un atributo vacío se conserva: data-cerrar="" es una marca válida que busca
 * el navegador. Solo se descarta class="", que no dice nada.
 */
export function el(etiqueta: string, atributos: Atributos = {}, ...hijos: Hijo[]): Nodo {
  const at = Object.entries(atributos)
    .filter(([k, v]) => v !== false && v != null && !(k === "class" && v === ""))
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escapar(String(v))}"`))
    .join("");
  return new Nodo(`<${etiqueta}${at}>${VACIOS.has(etiqueta) ? "" : `${unir(hijos)}</${etiqueta}>`}`);
}

/* Inserta contenido tal cual. Lee el aviso de arriba antes de usarla. */
export const bruto = (html: string) => new Nodo(html);

/* Escribe los dos idiomas; los estilos muestran el elegido. Por eso cambiar de idioma no recarga nada. */
export function t(texto: Bi): Nodo {
  if (texto.es === texto.en) return new Nodo(escapar(texto.es));
  return new Nodo(`<span lang="es">${escapar(texto.es)}</span><span lang="en">${escapar(texto.en)}</span>`);
}

export const clases = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

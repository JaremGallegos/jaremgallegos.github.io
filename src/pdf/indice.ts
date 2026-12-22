/*
 * Decide qué PDF existen y cómo se llaman.
 *
 * La página enlaza con estas mismas funciones. Un nombre escrito a mano en dos
 * sitios es un enlace roto esperando su turno.
 */
import type { Contenido } from "../datos/cargar.ts";
import { IDIOMAS, type Idioma } from "../nucleo/bi.ts";
import { datosArticulo } from "./articulo.ts";
import type { Compilador } from "./compilador.ts";
import { datosCv } from "./cv.ts";
import { rutaArticulo, rutaCv } from "./rutas.ts";

export type Pdfs = Record<string, Uint8Array>;
export type OpcionesPdf = { hoy: Date; conEjemplos?: boolean };

export function generarPdfs(c: Contenido, compilador: Compilador, opciones: OpcionesPdf): Pdfs {
  const autor = `${c.perfil.nombre} ${c.perfil.apellido}`;
  const textos = (clave: string) => {
    const texto = c.interfaz[clave];
    if (!texto) throw new Error(`Falta "${clave}" en contenido/interfaz.yaml`);
    return texto;
  };
  const deIdioma = (idioma: Idioma): Pdfs => ({
    [rutaCv(c.perfil, idioma)]: compilador.pdf("cv.typ", datosCv(c, { ...opciones, idioma })),
    ...Object.fromEntries(c.articulos.map((a) => [rutaArticulo(a.id, idioma), compilador.pdf("articulo.typ", datosArticulo(a, autor, idioma, textos))])),
  });
  return Object.assign({}, ...IDIOMAS.map(deIdioma));
}

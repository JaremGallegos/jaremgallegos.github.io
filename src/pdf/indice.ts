/*
 * Decide qué PDF existen y cómo se llaman.
 *
 * La página enlaza con las mismas funciones de rutas.ts. Un nombre escrito a
 * mano en dos sitios es un enlace roto esperando su turno.
 */
import type { Contenido } from "../datos/cargar.ts";
import type { Lector } from "../datos/lector.ts";
import { leerYaml } from "../datos/yaml.ts";
import { IDIOMAS, type Idioma } from "../nucleo/bi.ts";
import { datosArticulo } from "./articulo.ts";
import type { Compilador, Documento } from "./compilador.ts";
import { esquemaCv, esquemaPdfArticulo } from "./config.ts";
import { datosCv } from "./cv.ts";
import { rutaArticulo, rutaCv, rutaVista } from "./rutas.ts";

export type Pdfs = Record<string, Uint8Array | string>;
export interface OpcionesPdf { hoy: Date; conEjemplos?: boolean }

export function generarPdfs(c: Contenido, lector: Lector, compilador: Compilador, opciones: OpcionesPdf): Pdfs {
  const cv = leerYaml(lector, "typst/cv.yaml", esquemaCv);
  const articulo = leerYaml(lector, "typst/articulo.yaml", esquemaPdfArticulo);
  const autor = `${c.perfil.nombre} ${c.perfil.apellido}`;
  const textos = (clave: string) => {
    const texto = c.interfaz[clave];
    if (!texto) throw new Error(`Falta "${clave}" en contenido/interfaz.yaml`);
    return texto;
  };
  const archivos = (ruta: string, d: Documento): Pdfs => ({ [ruta]: d.pdf, [rutaVista(ruta)]: d.vista });
  const deIdioma = (idioma: Idioma): Pdfs[] => [
    archivos(rutaCv(c.perfil, idioma), compilador.documento(cv.plantilla, datosCv(c, cv, { ...opciones, idioma }))),
    ...c.articulos.map((a) => archivos(rutaArticulo(a.id, idioma), compilador.documento(articulo.plantilla, datosArticulo(a, articulo, autor, idioma, textos)))),
  ];
  return Object.assign({}, ...IDIOMAS.flatMap(deIdioma));
}

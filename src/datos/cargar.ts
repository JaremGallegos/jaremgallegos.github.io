/*
 * Reúne el contenido y lo entrega validado.
 *
 * O devuelve todo bien o lanza un error que se entienda. No hay término medio:
 * publicar medio portafolio es peor que no publicar nada.
 */
import { marked } from "marked";
import type { z } from "zod";
import { IDIOMAS, type Idioma } from "../nucleo/bi.ts";
import * as e from "./esquemas.ts";
import type { Lector } from "./lector.ts";
import { archivosQueFaltan, datosDeEjemplo, idsRepetidos } from "./revisar.ts";
import { enLista, leerYaml } from "./yaml.ts";

const leer = <T extends z.ZodType>(lector: Lector, archivo: string, esquema: T) => leerYaml(lector, `contenido/${archivo}`, esquema);

const rutaMarkdown = (id: string, idioma: Idioma) => `contenido/articulos/${id}.${idioma}.md`;
const leerMarkdown = (lector: Lector, id: string, idioma: Idioma) => lector.texto(rutaMarkdown(id, idioma)) ?? "";
const aHtml = (markdown: string) => marked.parse(markdown, { async: false });

export function cargarContenido(lector: Lector) {
  const perfil = leer(lector, "perfil.yaml", e.esquemaPerfil);
  const estudios = leer(lector, "estudios.yaml", e.esquemaEstudios);
  const experiencia = leer(lector, "experiencia.yaml", e.esquemaExperiencia);
  const proyectos = leer(lector, "proyectos.yaml", e.esquemaProyectos);
  const fichas = leer(lector, "articulos.yaml", e.esquemaArticulos);
  const interfaz = leer(lector, "interfaz.yaml", e.esquemaInterfaz);

  const datos = { perfil, estudios, experiencia, proyectos, articulos: fichas };
  const errores = [
    ...idsRepetidos(proyectos, "proyectos.yaml"),
    ...idsRepetidos(fichas, "articulos.yaml"),
    ...archivosQueFaltan(datos, (ruta) => lector.existe(ruta)),
    ...fichas.flatMap(({ id }) => IDIOMAS.map((l) => rutaMarkdown(id, l)).filter((r) => !lector.existe(r)).map((r) => `falta ${r}`)),
  ];
  if (errores.length) throw new Error(`Revisa el contenido:\n${enLista(errores)}`);

  const articulos: e.Articulo[] = fichas.map((a) => {
    const markdown = { es: leerMarkdown(lector, a.id, "es"), en: leerMarkdown(lector, a.id, "en") };
    return { ...a, markdown, cuerpo: { es: aHtml(markdown.es), en: aHtml(markdown.en) } };
  });
  return { perfil, estudios, experiencia, proyectos, articulos, interfaz, ejemplos: datosDeEjemplo(datos) };
}
export type Contenido = ReturnType<typeof cargarContenido>;

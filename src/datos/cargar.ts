/*
 * Reúne el contenido y lo entrega validado.
 *
 * O devuelve todo bien o lanza un error que se entienda. No hay término medio:
 * publicar medio portafolio es peor que no publicar nada.
 */
import { marked } from "marked";
import { parse } from "yaml";
import { z } from "zod";
import { IDIOMAS, type Idioma } from "../nucleo/bi.ts";
import * as e from "./esquemas.ts";
import type { Lector } from "./lector.ts";
import { archivosQueFaltan, datosDeEjemplo, idsRepetidos } from "./revisar.ts";

const enLista = (errores: readonly string[]) => errores.map((x) => `  · ${x}`).join("\n");

function leerYaml<T extends z.ZodType>(lector: Lector, archivo: string, esquema: T): z.output<T> {
  const ruta = `contenido/${archivo}`;
  const texto = lector.texto(ruta);
  if (texto === undefined) throw new Error(`Falta ${ruta}`);
  let datos: unknown;
  try {
    datos = parse(texto);
  } catch (causa) {
    throw new Error(`${ruta} no es un YAML válido:\n${(causa as Error).message}`);
  }
  const resultado = esquema.safeParse(datos);
  if (resultado.success) return resultado.data;
  const errores = resultado.error.issues.map((i) => `${i.path.join(" → ") || "(raíz)"}: ${i.message}`);
  throw new Error(`${ruta} tiene errores:\n${enLista(errores)}`);
}

const rutaMarkdown = (id: string, idioma: Idioma) => `contenido/articulos/${id}.${idioma}.md`;
const leerMarkdown = (lector: Lector, id: string, idioma: Idioma) => lector.texto(rutaMarkdown(id, idioma)) ?? "";
const aHtml = (markdown: string) => marked.parse(markdown, { async: false });

export function cargarContenido(lector: Lector) {
  const perfil = leerYaml(lector, "perfil.yaml", e.esquemaPerfil);
  const estudios = leerYaml(lector, "estudios.yaml", e.esquemaEstudios);
  const experiencia = leerYaml(lector, "experiencia.yaml", e.esquemaExperiencia);
  const proyectos = leerYaml(lector, "proyectos.yaml", e.esquemaProyectos);
  const fichas = leerYaml(lector, "articulos.yaml", e.esquemaArticulos);
  const interfaz = leerYaml(lector, "interfaz.yaml", e.esquemaInterfaz);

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

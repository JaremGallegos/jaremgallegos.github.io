/*
 * Lee un YAML y lo valida. O devuelve datos correctos o un error que diga
 * archivo, campo y motivo.
 */
import { parse } from "yaml";
import type { z } from "zod";
import type { Lector } from "./lector.ts";

export const enLista = (errores: readonly string[]) => errores.map((x) => `  · ${x}`).join("\n");

export function leerYaml<T extends z.ZodType>(lector: Lector, ruta: string, esquema: T): z.output<T> {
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

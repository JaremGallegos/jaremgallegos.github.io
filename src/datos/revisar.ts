/*
 * Revisiones que un esquema no puede hacer solo: archivos que faltan, nombres
 * repetidos y datos de ejemplo. Junta todos los errores antes de quejarse,
 * porque arreglarlos de uno en uno es una pérdida de tiempo.
 */
const ES_ARCHIVO = /^(fotos|pdf|videos)\//;

type Visita = (valor: unknown, camino: string) => void;

function recorrer(valor: unknown, camino: string, visitar: Visita): void {
  visitar(valor, camino);
  if (valor && typeof valor === "object") for (const [clave, v] of Object.entries(valor)) recorrer(v, `${camino} → ${clave}`, visitar);
}

export function archivosQueFaltan(datos: object, existe: (ruta: string) => boolean): string[] {
  const faltan: string[] = [];
  for (const [nombre, valor] of Object.entries(datos))
    recorrer(valor, nombre, (v, camino) => {
      if (typeof v === "string" && ES_ARCHIVO.test(v) && !existe(`archivos/${v}`)) faltan.push(`${camino}: no existe archivos/${v}`);
    });
  return faltan;
}

export function datosDeEjemplo(datos: object): string[] {
  const ejemplos: string[] = [];
  for (const [nombre, valor] of Object.entries(datos))
    recorrer(valor, nombre, (v, camino) => {
      if (v && typeof v === "object" && "ejemplo" in v && v.ejemplo) ejemplos.push(camino);
    });
  return ejemplos;
}

export function idsRepetidos(lista: readonly { id: string }[], archivo: string): string[] {
  const ids = lista.map((x) => x.id);
  const repetidos = new Set(ids.filter((id, i) => ids.indexOf(id) !== i));
  return [...repetidos].map((id) => `${archivo}: el id "${id}" está repetido`);
}

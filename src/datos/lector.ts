/*
 * De dónde sale el contenido.
 *
 * El resto del código pide textos a un Lector y no sabe que hay un disco
 * detrás. Mañana puede ser otra cosa, y solo cambia este archivo.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export interface Lector {
  /* Devuelve undefined si no existe. Que falte algo no es una excepción: es un dato. */
  texto(ruta: string): string | undefined;
  existe(ruta: string): boolean;
}

export class LectorDeDisco implements Lector {
  private readonly raiz: string;
  constructor(raiz: string) {
    this.raiz = raiz;
  }
  existe(ruta: string): boolean {
    return existsSync(join(this.raiz, ruta));
  }
  texto(ruta: string): string | undefined {
    return this.existe(ruta) ? readFileSync(join(this.raiz, ruta), "utf8") : undefined;
  }
}

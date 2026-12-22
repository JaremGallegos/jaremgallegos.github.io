/*
 * Recuerda el idioma entre visitas.
 *
 * localStorage lanza un error si el visitante bloquea el almacenamiento. No
 * poder recordar no es motivo para romper la página: por eso los catch vacíos.
 */
import type { Idioma } from "../nucleo/bi.ts";

const CLAVE = "idioma";

export function idiomaGuardado(): Idioma | undefined {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === "es" || v === "en" ? v : undefined;
  } catch {
    return undefined;
  }
}

export function guardarIdioma(idioma: Idioma): void {
  try {
    localStorage.setItem(CLAVE, idioma);
  } catch {}
}

/*
 * Corre antes de pintar la página y elige el idioma, para que no parpadee.
 *
 * Mantenlo corto: mientras esto trabaja, el visitante mira una pantalla vacía.
 */
import { idiomaGuardado } from "./memoria.ts";

const delNavegador = navigator.language.startsWith("es") ? "es" : "en";
document.documentElement.lang = idiomaGuardado() ?? delNavegador;

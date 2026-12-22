/*
 * Trozos de estilo que se repiten en más de una sección.
 */
import type { Estilo } from "./hoja.ts";
import { color as c } from "./tema.ts";

export const fila = (separacion: number): Estilo => ({ display: "flex", alignItems: "center", gap: separacion });
export const vacio = '""';
export const raya: Estilo = { content: vacio, position: "absolute", top: "-1px", left: 0, width: "38%", height: "2px", background: c.naranja };

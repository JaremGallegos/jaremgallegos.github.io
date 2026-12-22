/*
 * Convierte objetos de TypeScript en estilos.
 *
 * Un número son píxeles del diseño original (1440 x 900), no de la pantalla
 * del lector: se escribe en rem para que todo crezca a la vez.
 */
type Propiedad = Exclude<Extract<keyof CSSStyleDeclaration, string>, "length" | "parentRule" | "cssText" | "cssFloat">;
export type Estilo = { [P in Propiedad]?: string | number } & { [variable: `--${string}`]: string };
export type Hoja = Record<string, Estilo>;

/* Aquí un número es un número. Si falta una propiedad, sale en rem y no hace nada, sin avisar. */
const SIN_UNIDAD = new Set(["lineHeight", "fontWeight", "opacity", "zIndex", "flex", "flexGrow", "flexShrink", "order", "zoom", "gridRow", "gridColumn"]);
const BASE = 16;

const nombre = (p: string) =>
  p.startsWith("--") ? p : p.replace(/[A-Z]/g, (letra) => `-${letra.toLowerCase()}`).replace(/^webkit/, "-webkit");

const valor = (p: string, v: string | number) =>
  typeof v === "number" && v !== 0 && !SIN_UNIDAD.has(p) ? `${+(v / BASE).toFixed(4)}rem` : String(v);

const regla = ([selector, estilo]: [string, Estilo]) =>
  `${selector}{${Object.entries(estilo).map(([p, v]) => `${nombre(p)}:${valor(p, v as string | number)}`).join(";")}}`;

export const escribir = (hoja: Hoja): string => Object.entries(hoja).map(regla).join("\n");
export const cuando = (condicion: string, hoja: Hoja): string => `@media ${condicion}{\n${escribir(hoja)}\n}`;

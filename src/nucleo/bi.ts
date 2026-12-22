/* Texto en los dos idiomas del sitio. Si falta uno, no está terminado. */
export type Bi = { es: string; en: string };
export type Idioma = keyof Bi;
export const IDIOMAS = ["es", "en"] as const satisfies readonly Idioma[];

/* Claves de un registro, con la forma que pide zod para una lista de opciones. */
export const claves = <T extends object>(registro: T) => Object.keys(registro) as [keyof T & string, ...(keyof T & string)[]];

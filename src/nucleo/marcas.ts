/*
 * Logotipos de lenguajes y herramientas.
 *
 * Se buscan por su nombre: escribe "Docker" en el YAML y aparece el suyo. Lo
 * que no tenga logotipo (una norma, un método) se queda en texto, que es lo
 * correcto. Son marcas de sus dueños: sirven para nombrar la tecnología, no
 * para insinuar que te respaldan.
 *
 * Casi todos vienen de simple-icons (CC0). C# y LinkedIn no están ahí y se
 * tomaron de devicon (MIT, (c) 2015 konpa).
 */
import * as simpleIcons from "simple-icons";
import { bruto, type Nodo } from "./elementos.ts";

interface Marca { caja: string; trazo: string }

const PROPIAS: Record<string, Marca> = {
  "c#": { caja: "0 0 128 128", trazo: "M117.5 33.5l.3-.2c-.6-1.1-1.5-2.1-2.4-2.6L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.3.9 3.4l-.2.1c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c.1-.8 0-1.7-.4-2.6zm-53.5 70c-21.8 0-39.5-17.7-39.5-39.5S42.2 24.5 64 24.5c14.7 0 27.5 8.1 34.3 20l-13 7.5C81.1 44.5 73.1 39.5 64 39.5c-13.5 0-24.5 11-24.5 24.5s11 24.5 24.5 24.5c9.1 0 17.1-5 21.3-12.4l12.9 7.6c-6.8 11.8-19.6 19.8-34.2 19.8zM115 62h-3.2l-.9 4h4.1v5h-5l-1.2 6h-4.9l1.2-6h-3.8l-1.2 6h-4.8l1.2-6H94v-5h3.5l.9-4H94v-5h5.3l1.2-6h4.9l-1.2 6h3.8l1.2-6h4.8l-1.2 6h2.2v5zm-12.7 4h3.8l.9-4h-3.8z" },
  linkedin: { caja: "0 0 128 128", trazo: "M116 3H12a8.91 8.91 0 00-9 8.8v104.42a8.91 8.91 0 009 8.78h104a8.93 8.93 0 009-8.81V11.77A8.93 8.93 0 00116 3zM39.17 107H21.06V48.73h18.11zm-9-66.21a10.5 10.5 0 1110.49-10.5 10.5 10.5 0 01-10.54 10.48zM107 107H88.89V78.65c0-6.75-.12-15.44-9.41-15.44s-10.87 7.36-10.87 15V107H50.53V48.73h17.36v8h.24c2.42-4.58 8.32-9.41 17.13-9.41C103.6 47.28 107 59.35 107 75z" },
};
const deSimpleIcons = Object.values(simpleIcons).flatMap((i): [string, Marca][] =>
  "path" in i ? [[i.title.toLowerCase(), { caja: "0 0 24 24", trazo: i.path }]] : []);
const marcas = new Map<string, Marca>([...deSimpleIcons, ...Object.entries(PROPIAS)]);

export function marca(nombre: string): Nodo | undefined {
  const m = marcas.get(nombre.toLowerCase());
  return m && bruto(`<svg class="icono marca" viewBox="${m.caja}" aria-hidden="true"><path d="${m.trazo}" fill="currentColor"/></svg>`);
}

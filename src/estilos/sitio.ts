/*
 * Junta todas las hojas en una sola.
 *
 * El orden importa: primero lo común, después cada sección y al final las
 * medidas por pantalla, que ganan a lo anterior. Si lo cambias, se rompe.
 */
import { articulos } from "./articulos.ts";
import { base } from "./base.ts";
import { celular } from "./celular.ts";
import { computadora } from "./computadora.ts";
import { experiencia } from "./experiencia.ts";
import { escribir } from "./hoja.ts";
import { impresion } from "./impresion.ts";
import { modal } from "./modal.ts";
import { perfil } from "./perfil.ts";
import { proyectos } from "./proyectos.ts";

const fuente = (nombre: string, archivo: string, extra = "") =>
  `@font-face{font-family:"${nombre}";src:url(fuentes/${archivo}.woff2) format("woff2");font-weight:100 900;font-display:swap;${extra}}`;
const fuentes = [
  fuente("Archivo", "archivo", "font-stretch:62% 125%"),
  fuente("Source Serif", "source-serif"),
  fuente("Source Serif", "source-serif-italica", "font-style:italic"),
  fuente("JetBrains Mono", "jetbrains-mono"),
].join("\n");

const movimientos = `@page{margin:16mm}@keyframes abrir{from{opacity:0;transform:scale(.95)}}@keyframes aparecer{from{opacity:0}}@keyframes subir{from{opacity:0;transform:translateY(1.5rem)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after,::backdrop{animation:none!important;transition:none!important}}`;

const secciones = [base, perfil, experiencia, proyectos, modal, articulos].map(escribir);

export const css = [fuentes, ...secciones, computadora, celular, impresion, movimientos].join("\n");

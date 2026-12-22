/*
 * Datos de un artículo en PDF.
 */
import { marked } from "marked";
import type { Articulo, Investigacion } from "../datos/esquemas.ts";
import type { Bi, Idioma } from "../nucleo/bi.ts";
import { cita } from "../nucleo/cita.ts";
import type { ConfigArticulo } from "./config.ts";

export type Textos = (clave: string) => Bi;

const DATOS = ["entorno", "periodo", "rol", "equipos"] as const;
const ETAPAS = ["problema", "medicion", "intervencion", "resultado", "lecciones"] as const;

const datosInvestigacion = (v: Investigacion, l: Idioma, textos: Textos) => ({
  datos: DATOS.map((k) => ({ nombre: textos(k)[l], valor: v[k][l] })),
  etapas: ETAPAS.map((k) => ({
    nombre: textos(k)[l],
    texto: v[k][l],
    medidas: k === "resultado" ? (["antes", "despues"] as const).map((m) => ({ nombre: textos(m)[l], ...v[m] })) : [],
  })),
});

export const datosArticulo = (a: Articulo, config: ConfigArticulo, autor: string, l: Idioma, textos: Textos) => ({
  estilo: { pagina: config.pagina, letra: config.letra, color: config.color, justificar: config.justificar },
  idioma: l,
  titulo: a.titulo[l],
  autor,
  anio: String(a.anio),
  doi: a.doi ?? "",
  clase: textos(a.clase)[l],
  borrador: a.ejemplo === true,
  cuerpo: marked.lexer(a.markdown[l]),
  /* Sin datos reales la investigación son corchetes. En pantalla guían; impresos dan vergüenza. */
  investigacion: config.mostrarInvestigacion && a.investigacion && !a.ejemplo ? datosInvestigacion(a.investigacion, l, textos) : null,
  cita: config.mostrarCita ? cita(a, autor, l) : "",
  textos: { operativa: textos("operativa")[l], citar: textos("comoCitar")[l], borrador: textos("borrador")[l] },
});

/*
 * Datos del CV en PDF.
 *
 * Aquí NO entra nada marcado como ejemplo. La página puede enseñar un borrador;
 * un CV descargado se adjunta a una postulación y ya no se puede corregir.
 */
import type { Contenido } from "../datos/cargar.ts";
import type { Bi, Idioma } from "../nucleo/bi.ts";
import type { ConfigCv, SeccionCv } from "./config.ts";

const EN_CURSO: Bi = { es: "en curso", en: "in progress" };
const PROMEDIO: Bi = { es: "Promedio", en: "GPA" };

interface Entrada { titulo: string; lugar: string; periodo: string; puntos: string[] }
/* Cómo se dibuja una sección. La plantilla tiene una función por cada forma. */
type Seccion =
  | { forma: "parrafo"; contenido: string }
  | { forma: "entradas"; contenido: Entrada[] }
  | { forma: "lista" | "seguido"; contenido: string[] };

export interface Opciones { idioma: Idioma; hoy: Date; conEjemplos?: boolean }

const sinProtocolo = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

/* Un estudio que termina en el futuro se declara en curso. Callarlo es presentarlo como terminado. */
function periodoDeEstudio(texto: string, { idioma, hoy }: Opciones): string {
  const fin = Number(texto.match(/(\d{4})\D*$/)?.[1]);
  return fin > hoy.getFullYear() ? `${texto} (${EN_CURSO[idioma]})` : texto;
}

export function datosCv({ perfil, estudios, experiencia, proyectos }: Contenido, config: ConfigCv, opciones: Opciones) {
  const l = opciones.idioma;
  const reales = <T extends { ejemplo?: true | undefined }>(lista: readonly T[]) => lista.filter((x) => opciones.conEjemplos || !x.ejemplo);
  const habilidades = [...new Set([...config.habilidades, ...reales(proyectos).flatMap((p) => p.herramientas)])];

  const secciones: Record<SeccionCv, () => Seccion> = {
    resumen: () => ({ forma: "parrafo", contenido: config.resumen?.[l] ?? "" }),
    experiencia: () => ({
      forma: "entradas",
      contenido: reales(experiencia.empresas).flatMap((e) =>
        e.puestos.map((p) => ({
          titulo: p.cargo[l], lugar: e.nombre, periodo: (p.periodo ?? e.periodo)[l], puntos: [`${p.cifra} ${p.resultado[l]}. ${p.detalle[l]}`],
        }))),
    }),
    proyectos: () => ({
      forma: "entradas",
      contenido: reales(proyectos).map((p) => ({ titulo: p.nombre[l], lugar: p.herramientas.join(", "), periodo: "", puntos: [p.resumen[l]] })),
    }),
    estudios: () => ({
      forma: "entradas",
      contenido: reales(estudios).map((e) => ({
        titulo: (e.cv?.titulo ?? e.titulo)[l],
        lugar: e.cv?.institucion ?? e.lugar,
        periodo: periodoDeEstudio((e.cv?.periodo ?? e.periodo)?.[l] ?? "", opciones),
        puntos: [...(e.promedio ? [`${PROMEDIO[l]}: ${e.promedio}`] : []), ...(e.cv?.puntos ?? []).map((p) => p[l])],
      })),
    }),
    certificaciones: () => ({ forma: "lista", contenido: reales(perfil.certificaciones).map((c) => c.nombre) }),
    habilidades: () => ({ forma: "seguido", contenido: habilidades }),
    idiomas: () => ({ forma: "lista", contenido: config.idiomas.map((i) => i[l]) }),
  };

  return {
    idioma: l,
    estilo: { pagina: config.pagina, letra: config.letra, color: config.color },
    nombre: `${perfil.nombre} ${perfil.apellido}`,
    cargo: perfil.cargo[l],
    contacto: [
      { texto: perfil.correo, enlace: `mailto:${perfil.correo}` },
      ...[perfil.linkedin, perfil.github].map((url) => ({ texto: sinProtocolo(url), enlace: url })),
    ],
    claves: [perfil.cargo[l], ...habilidades],
    secciones: config.secciones.map((s) => ({ titulo: s.titulo[l], ...secciones[s.clave]() })).filter((s) => s.contenido.length > 0),
  };
}

/*
 * Datos del CV en PDF.
 *
 * Aquí NO entra nada marcado como ejemplo. La página puede enseñar un borrador;
 * un CV descargado se adjunta a una postulación y ya no se puede corregir.
 */
import type { Contenido } from "../datos/cargar.ts";
import type { Bi, Idioma } from "../nucleo/bi.ts";

const TITULOS: Record<string, Bi> = {
  resumen: { es: "Resumen profesional", en: "Professional summary" },
  experiencia: { es: "Experiencia profesional", en: "Work experience" },
  proyectos: { es: "Proyectos", en: "Projects" },
  estudios: { es: "Educación", en: "Education" },
  certificaciones: { es: "Certificaciones", en: "Certifications" },
  habilidades: { es: "Habilidades técnicas", en: "Technical skills" },
};
const EN_CURSO: Bi = { es: "en curso", en: "in progress" };
const PROMEDIO: Bi = { es: "Promedio", en: "GPA" };

type Entrada = { titulo: string; lugar: string; periodo: string; puntos: string[] };
export type Opciones = { idioma: Idioma; hoy: Date; conEjemplos?: boolean };

/* Un estudio que termina en el futuro se declara en curso. Callarlo es presentarlo como terminado. */
function periodo(texto: string, { idioma, hoy }: Opciones): string {
  const fin = Number(texto.match(/(\d{4})\D*$/)?.[1]);
  return fin > hoy.getFullYear() ? `${texto} (${EN_CURSO[idioma]})` : texto;
}

export function datosCv({ perfil, estudios, experiencia, proyectos }: Contenido, opciones: Opciones) {
  const l = opciones.idioma;
  const reales = <T extends { ejemplo?: true | undefined }>(lista: readonly T[]) => lista.filter((x) => opciones.conEjemplos || !x.ejemplo);

  const trabajos: Entrada[] = reales(experiencia.empresas).flatMap((e) =>
    e.puestos.map((p) => ({
      titulo: p.cargo[l], lugar: e.nombre, periodo: (p.periodo ?? e.periodo)[l], puntos: [`${p.cifra} ${p.resultado[l]}. ${p.detalle[l]}`],
    })));
  const obras: Entrada[] = reales(proyectos).map((p) => ({
    titulo: p.nombre[l], lugar: p.herramientas.join(", "), periodo: "", puntos: [p.resumen[l]],
  }));
  const formacion: Entrada[] = reales(estudios).map((e) => ({
    titulo: (e.cv?.titulo ?? e.titulo)[l],
    lugar: e.cv?.institucion ?? e.lugar,
    periodo: periodo((e.cv?.periodo ?? e.periodo)?.[l] ?? "", opciones),
    puntos: [...(e.promedio ? [`${PROMEDIO[l]}: ${e.promedio}`] : []), ...(e.cv?.puntos ?? []).map((p) => p[l])],
  }));

  const habilidades = [...new Set(reales(proyectos).flatMap((p) => p.herramientas))];
  return {
    idioma: l,
    titulos: Object.fromEntries(Object.entries(TITULOS).map(([k, v]) => [k, v[l]])),
    nombre: `${perfil.nombre} ${perfil.apellido}`,
    cargo: perfil.cargo[l],
    correo: perfil.correo, linkedin: perfil.linkedin, github: perfil.github,
    resumen: perfil.resumen?.[l] ?? "",
    experiencia: trabajos, proyectos: obras, estudios: formacion,
    certificaciones: reales(perfil.certificaciones).map((c) => c.nombre),
    habilidades,
    claves: [perfil.cargo[l], ...habilidades],
  };
}

/*
 * Reglas de los datos.
 *
 * Todo YAML pasa por aquí. strictObject es a propósito: un campo mal escrito
 * tiene que fallar al generar, no desaparecer en silencio.
 *
 * Las opciones de iconos, dibujos y simulaciones salen de sus registros. No
 * copies esas listas aquí: dos listas iguales dejan de ser iguales.
 */
import { z } from "zod";
import { claves } from "../nucleo/bi.ts";
import { iconos } from "../nucleo/iconos.ts";
import { diagramas } from "../simulaciones/diagramas.ts";
import { simulaciones } from "../simulaciones/indice.ts";
import { miniaturas } from "../simulaciones/miniaturas.ts";

/* Un texto simple vale para los dos idiomas: sirve para nombres propios y fechas. */
export const textoBi = z.union([
  z.string().min(1).transform((t) => ({ es: t, en: t })),
  z.strictObject({ es: z.string().min(1), en: z.string().min(1) }),
]);
const bi = textoBi;
const ejemplo = z.literal(true).optional();
const ruta = z.string().regex(/^(fotos|pdf|videos)\/[\w.\-/]+$/, "debe empezar por fotos/, pdf/ o videos/");
const enlace = z.url({ protocol: /^https$/ });
const id = z.string().regex(/^[a-z0-9-]+$/, "usa solo minúsculas, números y guiones");

export const esquemaPerfil = z.strictObject({
  nombre: z.string(),
  apellido: z.string(),
  cargo: bi,
  foto: z.strictObject({ archivo: ruta, ejemplo }),
  mensajeFoto: bi,
  correo: z.email(),
  linkedin: enlace,
  github: enlace,
  certificaciones: z.array(
    z.strictObject({
      nombre: z.string(),
      icono: z.enum(claves(iconos)),
      /* Página donde cualquiera la comprueba, por ejemplo en Credly. */
      enlace: enlace.optional(),
      /* Insignia oficial. Reemplaza al icono. */
      imagen: ruta.optional(),
      ejemplo,
    }),
  ),
});

export const esquemaEstudios = z.array(
  z.strictObject({
    titulo: bi,
    lugar: z.string(),
    promedio: z.string().optional(),
    periodo: bi.optional(),
    /* Tu título: una página que lo verifique o un archivo tuyo. */
    enlace: z.union([enlace, ruta]).optional(),
    /* En pantalla hay poco sitio; en el CV va el nombre oficial completo. */
    cv: z.strictObject({ titulo: bi, institucion: z.string(), periodo: bi.optional(), puntos: z.array(bi).default([]) }).optional(),
    ejemplo,
  }),
);

const medio = z.strictObject({ imagen: ruta.optional(), pdf: ruta.optional(), texto: bi });
export const esquemaExperiencia = z.strictObject({
  frase: z.strictObject({ fuerte: bi, suave: bi, ejemplo }),
  empresas: z.array(
    z.strictObject({
      nombre: z.string(),
      periodo: bi,
      ejemplo,
      puestos: z
        .array(
          z.strictObject({
            cargo: bi,
            periodo: bi.optional(),
            cifra: z.string(),
            resultado: bi,
            detalle: bi,
            medios: z.array(medio).default([]),
          }),
        )
        .min(1),
    }),
  ),
});

const textosDocumento = { nombre: bi, titulo: bi, texto: bi };
export const esquemaDocumento = z.discriminatedUnion("clase", [
  z.strictObject({
    clase: z.literal("video"),
    ...textosDocumento,
    archivo: ruta.optional(),
    segundos: z.number().int().positive().max(60, "un video dura 60 segundos como máximo").optional(),
  }),
  z.strictObject({ clase: z.literal("diagrama"), ...textosDocumento, dibujo: z.enum(claves(diagramas)) }),
  z.strictObject({ clase: z.literal("pdf"), ...textosDocumento, archivo: ruta.optional() }),
  z.strictObject({ clase: z.literal("codigo"), ...textosDocumento, enlace: enlace.optional() }),
]);

export const TIPOS = ["industriales", "redes", "informacion"] as const;
export const SECTORES = ["energia", "telecomunicaciones", "mineria"] as const;

export const esquemaProyectos = z
  .array(
    z.strictObject({
      id,
      nombre: bi,
      resumen: bi,
      pregunta: bi,
      tipo: z.enum(TIPOS),
      sector: z.enum(SECTORES),
      herramientas: z.array(z.string()),
      simulacion: z.enum(claves(simulaciones)),
      ejemplo,
      documentos: z.array(esquemaDocumento).min(1),
    }),
  )
  .min(1);

const esquemaInvestigacion = z.strictObject({
  entorno: bi, periodo: bi, rol: bi, equipos: bi,
  problema: bi, medicion: bi, intervencion: bi, resultado: bi, lecciones: bi,
  antes: z.strictObject({ valor: z.string(), unidad: z.string() }),
  despues: z.strictObject({ valor: z.string(), unidad: z.string() }),
  evidencias: z.array(
    z.strictObject({ icono: z.enum(claves(iconos)), nombre: bi, detalle: bi, archivo: ruta.optional() }),
  ),
});

export const esquemaArticulos = z
  .array(
    z.strictObject({
      id,
      pregunta: bi,
      titulo: bi,
      clase: z.enum(["tecnico", "operativa"]),
      anio: z.number().int(),
      miniatura: z.enum(claves(miniaturas)),
      simulacion: z.literal("cable").optional(),
      doi: z.string().regex(/^10\.\d{4,}\/\S+$/, "un DOI empieza por 10.").optional(),
      ejemplo,
      investigacion: esquemaInvestigacion.optional(),
    }),
  )
  .min(1);

export const esquemaInterfaz = z.record(z.string(), bi);

export type { Bi } from "../nucleo/bi.ts";
export type Perfil = z.infer<typeof esquemaPerfil>;
export type Estudio = z.infer<typeof esquemaEstudios>[number];
export type Experiencia = z.infer<typeof esquemaExperiencia>;
export type Proyecto = z.infer<typeof esquemaProyectos>[number];
export type Documento = Proyecto["documentos"][number];
export type Articulo = z.infer<typeof esquemaArticulos>[number] & { cuerpo: { es: string; en: string }; markdown: { es: string; en: string } };
export type Investigacion = z.infer<typeof esquemaInvestigacion>;

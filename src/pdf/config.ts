/*
 * Ajustes de los PDF: typst/cv.yaml y typst/articulo.yaml.
 *
 * Se validan igual que el contenido. Una fuente mal escrita tiene que fallar
 * aquí: Typst la cambiaría por otra y nadie se daría cuenta.
 */
import { z } from "zod";
import { textoBi } from "../datos/esquemas.ts";

const plantilla = z.string().regex(/^[\w-]+\.typ$/, "escribe solo el nombre, por ejemplo cv-ats.typ");
const color = z.string().regex(/^#[0-9a-f]{6}$/i, 'usa el formato "#rrggbb"');
const tamano = z.number().min(6).max(60);
const pagina = z.strictObject({
  papel: z.enum(["a4", "us-letter"]),
  margenLateral: z.number().min(0.5).max(6),
  margenVertical: z.number().min(0.5).max(6),
});

export const SECCIONES_CV = ["resumen", "experiencia", "proyectos", "estudios", "certificaciones", "habilidades", "idiomas"] as const;

export const esquemaCv = z.strictObject({
  plantilla,
  pagina,
  letra: z.strictObject({ familia: z.string(), tamano, tamanoNombre: tamano }),
  color: z.strictObject({ texto: color, linea: color }),
  resumen: textoBi.optional(),
  habilidades: z.array(z.string()).default([]),
  idiomas: z.array(textoBi).default([]),
  secciones: z.array(z.strictObject({ clave: z.enum(SECCIONES_CV), titulo: textoBi })).min(1),
});

export const esquemaPdfArticulo = z.strictObject({
  plantilla,
  pagina,
  letra: z.strictObject({ titulos: z.string(), texto: z.string(), tamano, tamanoTitulo: tamano }),
  color: z.strictObject({ suave: color, fondo: color }),
  justificar: z.boolean(),
  mostrarCita: z.boolean(),
  mostrarInvestigacion: z.boolean(),
});

export type ConfigCv = z.infer<typeof esquemaCv>;
export type ConfigArticulo = z.infer<typeof esquemaPdfArticulo>;
export type SeccionCv = (typeof SECCIONES_CV)[number];

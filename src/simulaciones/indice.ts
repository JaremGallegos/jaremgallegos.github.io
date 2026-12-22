/*
 * Registro de simulaciones.
 *
 * Para añadir una: crea su archivo y ponla en esta lista. Nada más. El YAML la
 * acepta solo y ningún otro archivo se entera.
 */
import { cluster } from "./cluster.ts";
import { dmz } from "./dmz.ts";
import { fabric } from "./fabric.ts";
import { subestacion } from "./subestacion.ts";
import type { Simulacion } from "./trazos.ts";

export const simulaciones = { subestacion, cluster, dmz, fabric } satisfies Record<string, Simulacion>;
export type NombreSimulacion = keyof typeof simulaciones;

/* Encuadre común. Todas se dibujan dentro de él o se ven cortadas. */
export const VENTANA = "14 42 540 184";

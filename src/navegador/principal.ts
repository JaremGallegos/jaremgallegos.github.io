/*
 * Punto de entrada. Solo enciende las piezas.
 *
 * Las rutas van después de los reproductores porque un enlace directo a un
 * proyecto abre su modal al cargar y necesita encontrarlos listos.
 */
import { iniciarCable } from "./cable.ts";
import { iniciarControles } from "./controles.ts";
import { iniciarDesvanecido } from "./desvanecer.ts";
import { iniciarEscenas } from "./escenas.ts";
import { iniciarIdioma } from "./idioma.ts";
import { iniciarLector } from "./lector.ts";
import { iniciarProyectos } from "./proyectos.ts";
import { iniciarReloj } from "./reloj.ts";
import { iniciarReproductores } from "./reproductor.ts";
import { iniciarRutas } from "./rutas.ts";
import { iniciarVisorPdf } from "./visor-pdf.ts";

iniciarIdioma();
iniciarControles();
iniciarProyectos();
iniciarLector();
iniciarVisorPdf();
iniciarEscenas();
iniciarReproductores();
iniciarCable();
iniciarDesvanecido();
iniciarRutas();
iniciarReloj();

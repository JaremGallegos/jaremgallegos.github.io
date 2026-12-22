/*
 * npm run muestra: escribe en muestras/ los PDF incluyendo los datos de ejemplo.
 *
 * Sirve para ver la plantilla llena. Esa carpeta no se publica ni se sube.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { cargarContenido } from "./datos/cargar.ts";
import { LectorDeDisco } from "./datos/lector.ts";
import { CompiladorTypst } from "./pdf/compilador.ts";
import { generarPdfs } from "./pdf/indice.ts";

const RAIZ = join(import.meta.dirname, "..");
const DESTINO = join(RAIZ, "muestras");

const lector = new LectorDeDisco(RAIZ);
const pdfs = generarPdfs(cargarContenido(lector), lector, new CompiladorTypst(RAIZ), { hoy: new Date(), conEjemplos: true });
mkdirSync(DESTINO, { recursive: true });
const soloPdf = Object.entries(pdfs).filter(([ruta]) => ruta.endsWith(".pdf"));
for (const [ruta, datos] of soloPdf) writeFileSync(join(DESTINO, `EJEMPLO-${basename(ruta)}`), datos);
console.log(`${soloPdf.length} PDF de muestra en muestras/`);

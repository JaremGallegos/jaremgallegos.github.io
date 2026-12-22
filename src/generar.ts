/*
 * npm run generar: lee contenido/ y escribe el sitio en la carpeta sitio/.
 *
 * Aquí se elige de dónde se lee y dónde se escribe. Todo lo demás recibe eso
 * hecho. Primero se arma en memoria y al final se escribe: si algo falla, el
 * sitio anterior sigue intacto.
 */
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { build, type Format } from "esbuild";
import { pagina } from "./componentes/pagina.ts";
import { cargarContenido } from "./datos/cargar.ts";
import { LectorDeDisco } from "./datos/lector.ts";
import { CompiladorTypst } from "./pdf/compilador.ts";
import { generarPdfs } from "./pdf/indice.ts";
import { css } from "./estilos/sitio.ts";

const RAIZ = join(import.meta.dirname, "..");
const SITIO = join(RAIZ, "sitio");
type Archivos = Record<string, string | Uint8Array>;

async function empaquetar(archivo: string, formato: Format): Promise<string> {
  const { outputFiles } = await build({
    entryPoints: [join(RAIZ, "src/navegador", archivo)], bundle: true, minify: true, write: false, format: formato, target: "es2022",
  });
  return outputFiles[0]!.text.trim();
}

function escribir(archivos: Archivos): void {
  rmSync(SITIO, { recursive: true, force: true });
  mkdirSync(SITIO, { recursive: true });
  cpSync(join(RAIZ, "archivos"), SITIO, { recursive: true, filter: (ruta) => !ruta.endsWith(".gitkeep") });
  mkdirSync(join(SITIO, "pdf"), { recursive: true });
  for (const [nombre, datos] of Object.entries(archivos)) writeFileSync(join(SITIO, nombre), datos);
}

async function generar(): Promise<readonly string[]> {
  const lector = new LectorDeDisco(RAIZ);
  const contenido = cargarContenido(lector);
  const [inicio, guion] = await Promise.all([empaquetar("inicio.ts", "iife"), empaquetar("principal.ts", "esm")]);
  const version = createHash("sha256").update(guion + css).digest("hex").slice(0, 8);
  const html = pagina(contenido, { inicio, version, url: process.env["SITIO_URL"] ?? "" });
  const pdfs = generarPdfs(contenido, lector, new CompiladorTypst(RAIZ), { hoy: new Date() });
  escribir({ ...pdfs, "index.html": html, "sitio.js": guion, "estilos.css": css });
  return contenido.ejemplos;
}

try {
  const ejemplos = await generar();
  console.log("Sitio generado en la carpeta sitio/");
  if (ejemplos.length) console.log(`Quedan ${ejemplos.length} datos de ejemplo por reemplazar:\n${ejemplos.map((x) => `  · ${x}`).join("\n")}`);
} catch (causa) {
  console.error(`\nNo se generó el sitio.\n${(causa as Error).message}\n`);
  process.exitCode = 1;
}

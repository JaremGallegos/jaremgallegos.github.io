/*
 * npm run dev: muestra el sitio en tu computadora y lo actualiza al guardar.
 *
 * Es para trabajar, no para publicar: solo escucha en tu propio equipo.
 */
import { spawnSync } from "node:child_process";
import { readFileSync, watch } from "node:fs";
import { createServer, type ServerResponse } from "node:http";
import { extname, join, normalize } from "node:path";

const RAIZ = join(import.meta.dirname, "..");
const PUERTO = 4321;
const TIPOS: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".pdf": "application/pdf", ".mp4": "video/mp4",
};
const abiertos = new Set<ServerResponse>();

/* Cada vez en un proceso nuevo: Node no vuelve a leer un módulo que ya cargó. */
const generar = () => spawnSync(process.execPath, [join(RAIZ, "src/generar.ts")], { stdio: "inherit" }).status === 0;

generar();
let espera: NodeJS.Timeout | undefined;
for (const carpeta of ["contenido", "src", "archivos", "plantillas"])
  watch(join(RAIZ, carpeta), { recursive: true }, () => {
    clearTimeout(espera);
    espera = setTimeout(() => generar() && abiertos.forEach((r) => r.write("data: listo\n\n")), 150);
  });

createServer((pedido, respuesta) => {
  const ruta = decodeURIComponent(new URL(pedido.url ?? "/", "http://localhost").pathname);
  if (ruta === "/__cambios") {
    respuesta.writeHead(200, { "content-type": "text/event-stream" });
    abiertos.add(respuesta);
    pedido.on("close", () => abiertos.delete(respuesta));
    return;
  }
  try {
    const archivo = normalize(ruta === "/" ? "/index.html" : ruta);
    let cuerpo: Buffer | string = readFileSync(join(RAIZ, "sitio", archivo));
    if (archivo.endsWith("index.html")) cuerpo = `${cuerpo}<script>new EventSource("/__cambios").onmessage=()=>location.reload()</script>`;
    respuesta.writeHead(200, { "content-type": TIPOS[extname(archivo)] ?? "application/octet-stream", "cache-control": "no-store" }).end(cuerpo);
  } catch {
    respuesta.writeHead(404).end("No existe");
  }
}).listen(PUERTO, "127.0.0.1", () => console.log(`\nAbre http://localhost:${PUERTO}`));

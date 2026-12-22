/*
 * La dirección (#...) decide qué se ve.
 *
 * Es la única fuente de verdad. Gracias a eso funcionan el botón Atrás,
 * recargar y compartir un enlace a un proyecto. Si algo cambia de pantalla sin
 * pasar por aquí, los tres se rompen a la vez.
 */
import { mostrarArticulo } from "./lector.ts";
import { elegirProyecto } from "./proyectos.ts";
import { movil, uno, varios } from "./util.ts";
import { abrirModal, cerrarModales, iniciarVentanas } from "./ventanas.ts";

const SECCIONES = ["perfil", "experiencia", "proyectos", "articulos"] as const;
type Seccion = (typeof SECCIONES)[number];
interface Ruta { seccion: Seccion; proyecto?: string; articulo?: string; investigacion: boolean }

const rutaProyecto = (id: string) => `#proyecto/${id}`;
const esSeccion = (s: string | undefined): s is Seccion => (SECCIONES as readonly (string | undefined)[]).includes(s);

/* Lo que no se reconoce lleva al perfil. */
export function leerRuta(hash: string): Ruta {
  const [raiz, id, extra] = hash.replace(/^#/, "").split("/");
  if (raiz === "proyecto" && id) return { seccion: "proyectos", proyecto: id, investigacion: false };
  if (raiz === "articulos") return { seccion: raiz, investigacion: extra === "investigacion", ...(id && { articulo: id }) };
  return { seccion: esSeccion(raiz) ? raiz : "perfil", investigacion: false };
}

let seccionPrevia: Seccion = "proyectos";

function mostrarSeccion(seccion: Seccion, leyendo: boolean): void {
  const enArticulos = seccion === "articulos";
  document.body.dataset["seccion"] = seccion;
  document.body.classList.toggle("leyendo", leyendo);
  if (!enArticulos) document.body.classList.remove("grande");
  uno("#portafolio")!.hidden = enArticulos;
  uno("#vista-articulos")!.hidden = !enArticulos;
  for (const p of varios("[data-pestana]")) {
    if (p.dataset["pestana"] === seccion) p.setAttribute("aria-current", "page");
    else p.removeAttribute("aria-current");
  }
}

function ir(): void {
  const ruta = leerRuta(location.hash);
  const cambia = document.body.dataset["seccion"] !== ruta.seccion;
  cerrarModales(ruta.proyecto);
  mostrarSeccion(ruta.seccion, ruta.articulo !== undefined);
  if (ruta.seccion === "articulos") mostrarArticulo(ruta.articulo, ruta.investigacion);

  if (ruta.proyecto && abrirModal(ruta.proyecto)) {
    elegirProyecto(ruta.proyecto);
    return;
  }
  seccionPrevia = ruta.seccion;
  if (movil.matches && (cambia || ruta.seccion === "articulos")) scrollTo(0, 0);
}

/* Al cerrar la modal se vuelve a la sección de antes, sin dejar otra entrada en el historial. */
function alCerrarModal(id: string): void {
  if (location.hash !== rutaProyecto(id)) return;
  history.replaceState(null, "", `#${seccionPrevia}`);
  ir();
}

export function iniciarRutas(): void {
  iniciarVentanas(alCerrarModal);
  addEventListener("hashchange", ir);
  ir();
}

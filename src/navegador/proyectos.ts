/*
 * Elegir y filtrar proyectos.
 *
 * El destacado siempre está en la lista visible. Si el filtro lo esconde, se
 * destaca el primero que quede: enseñar uno que no cumple el filtro confunde.
 */
import { alPulsar, marcar, uno, varios } from "./util.ts";

const TODOS = "todos";
const filtro = { tipo: TODOS, sector: TODOS };

const filas = () => varios("[data-elegir]");
const cumple = (valor: string | undefined, buscado: string) => buscado === TODOS || valor === buscado;

export function elegirProyecto(id: string | undefined): void {
  for (const t of varios("[data-proyecto]")) t.hidden = t.dataset["proyecto"] !== id;
  for (const f of filas()) f.classList.toggle("activa", f.dataset["elegir"] === id);
  marcar(filas(), (f) => f.dataset["elegir"] === id);
}

function filtrar(): void {
  marcar(varios("[data-tipo]"), (b) => b.dataset["tipo"] === filtro.tipo);
  marcar(varios("[data-sector]"), (b) => b.dataset["sector"] === filtro.sector);
  const nombre = filtro.sector === TODOS ? "sector" : filtro.sector;
  for (const n of varios(".sector [data-nombre]")) n.hidden = n.dataset["nombre"] !== nombre;
  uno(".sector")!.classList.toggle("elegido", filtro.sector !== TODOS);

  for (const f of filas()) f.hidden = !cumple(f.dataset["deTipo"], filtro.tipo) || !cumple(f.dataset["deSector"], filtro.sector);
  const quedan = filas().filter((f) => !f.hidden);
  uno(".sin-resultados")!.hidden = quedan.length > 0;
  if (!quedan.some((f) => f.classList.contains("activa"))) elegirProyecto(quedan[0]?.dataset["elegir"]);
}

function colocarMenu(menu: HTMLElement): void {
  const r = uno(".sector")!.getBoundingClientRect();
  menu.style.top = `${r.bottom + 6}px`;
  menu.style.right = `${document.documentElement.clientWidth - r.right}px`;
}

export function iniciarProyectos(): void {
  const menu = uno("#menu-sector")!;
  menu.addEventListener("beforetoggle", () => colocarMenu(menu));
  alPulsar("[data-tipo]", (b) => {
    filtro.tipo = b.dataset["tipo"]!;
    filtrar();
  });
  alPulsar("[data-sector]", (b) => {
    filtro.sector = b.dataset["sector"]!;
    filtrar();
    menu.hidePopover();
  });
  alPulsar("[data-elegir]", (f) => {
    const id = f.dataset["elegir"]!;
    elegirProyecto(id);
    uno(`[data-proyecto="${id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
}

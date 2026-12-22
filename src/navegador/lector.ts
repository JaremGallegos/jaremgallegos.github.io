/* Muestra un artículo, su lectura o su investigación. */
import { alPulsar, marcar, uno, varios } from "./util.ts";

const mostrar = (el: HTMLElement | null, si: boolean) => {
  if (el) el.hidden = !si;
};

/* Un id que no existe muestra el primero: un enlace viejo no debe dejar la pantalla vacía. */
export function mostrarArticulo(id: string | undefined, pideInvestigacion: boolean): void {
  const todos = varios("[data-articulo]");
  const actual = todos.find((a) => a.dataset["articulo"] === id) ?? todos[0]!;
  const clave = actual.dataset["articulo"];
  const investigacion = uno(".investigacion", actual);
  const investiga = pideInvestigacion && investigacion !== null;

  for (const a of todos) mostrar(a, a === actual);
  for (const p of varios("[data-pregunta]")) p.classList.toggle("activa", p.dataset["pregunta"] === clave);
  for (const e of varios("[data-evidencias]")) mostrar(e, investiga && e.dataset["evidencias"] === clave);
  actual.classList.toggle("investiga", investiga);
  mostrar(investigacion, investiga);
  mostrar(uno(".volver-articulo", actual), investiga);
  mostrar(uno(".preguntas"), !investiga);
  mostrar(uno('[data-titulo="lista"]'), !investiga);
  mostrar(uno('[data-titulo="investigacion"]'), investiga);
}

export const iniciarLector = () =>
  alPulsar("[data-ver-modo]", (boton) => {
    const articulo = boton.closest<HTMLElement>("article")!;
    articulo.dataset["modo"] = boton.dataset["verModo"]!;
    marcar(varios("[data-ver-modo]", articulo), (b) => b === boton);
  });

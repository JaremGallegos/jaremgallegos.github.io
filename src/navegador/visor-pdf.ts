/*
 * Abre un documento en una ventana, con la opción de descargarlo.
 *
 * Muestra la vista que dibuja Typst y no el PDF: muchos celulares no saben
 * enseñar un PDF dentro de una página y dejarían un cuadro vacío. El botón es
 * un enlace normal al archivo, así que sigue sirviendo si esto falla.
 */
import { alPulsar, uno } from "./util.ts";

const quiereOtraPestana = (ev: MouseEvent) => ev.ctrlKey || ev.metaKey || ev.shiftKey;

function abrir(enlace: HTMLElement): void {
  const visor = uno<HTMLDialogElement>("#visor-pdf")!;
  const hoja = uno<HTMLImageElement>("img", visor)!;
  const titulo = enlace.dataset["titulo"] ?? "";
  uno("[data-titulo-pdf]", visor)!.textContent = titulo;
  uno<HTMLAnchorElement>("[data-descargar]", visor)!.href = (enlace as HTMLAnchorElement).href;
  hoja.src = enlace.dataset["vista"]!;
  hoja.alt = titulo;
  visor.showModal();
  uno(".ampliable", visor)!.scrollTo(0, 0);
}

export function iniciarVisorPdf(): void {
  alPulsar("[data-vista]", (enlace, ev) => {
    if (quiereOtraPestana(ev)) return;
    ev.preventDefault();
    abrir(enlace);
  });
  /* Al ir a otra pantalla el documento se cierra: tapar la nueva parece un error. */
  addEventListener("hashchange", () => uno<HTMLDialogElement>("#visor-pdf")!.close());
}

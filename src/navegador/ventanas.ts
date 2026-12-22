/*
 * Modal del proyecto y visor de fotos.
 *
 * Usan <dialog>: el navegador ya resuelve Esc, el foco y el fondo. No lo
 * reescribas a mano, que saldrá peor.
 */
import { reiniciarEn } from "./reproductor.ts";
import { alPulsar, textoDe, uno, varios } from "./util.ts";

const modales = () => varios<HTMLDialogElement>("[data-modal]");
const detenerVideos = (zona: ParentNode) => {
  for (const v of varios<HTMLVideoElement>("video", zona)) v.pause();
};

export function abrirModal(id: string): boolean {
  const modal = modales().find((d) => d.dataset["modal"] === id);
  if (!modal) return false;
  if (!modal.open) modal.showModal();
  reiniciarEn(modal);
  return true;
}
export function cerrarModales(menos?: string): void {
  for (const d of modales()) if (d.open && d.dataset["modal"] !== menos) d.close();
}

function verDocumento(boton: HTMLElement): void {
  const modal = boton.closest("dialog")!;
  for (const b of varios("[data-ver]", modal)) b.classList.toggle("activo", b === boton);
  for (const p of varios("[data-panel]", modal)) p.hidden = p.dataset["panel"] !== boton.dataset["ver"];
  detenerVideos(modal);
  uno(".marco", modal)!.scrollTo({ top: 0, behavior: "smooth" });
}

function verImagen(boton: HTMLElement): void {
  const visor = uno<HTMLDialogElement>("#visor-imagen")!;
  const img = uno<HTMLImageElement>("img", visor)!;
  img.src = boton.dataset["imagen"]!;
  img.alt = textoDe(boton);
  visor.showModal();
}

export function iniciarVentanas(alCerrar: (id: string) => void): void {
  for (const d of modales())
    d.addEventListener("close", () => {
      detenerVideos(d);
      alCerrar(d.dataset["modal"]!);
    });
  alPulsar("[data-ver]", verDocumento);
  alPulsar("[data-imagen]", verImagen);
  alPulsar("[data-cerrar]", (b) => b.closest("dialog")!.close());
  /* Pulsar el fondo cuenta como pulsar el propio <dialog>; pulsar dentro, no. */
  alPulsar("dialog", (d, ev) => {
    if (ev.target === d) (d as HTMLDialogElement).close();
  });
}

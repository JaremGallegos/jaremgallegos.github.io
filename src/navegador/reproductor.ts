/*
 * Reproduce una simulación como si fuera un video: pausa y barra de tiempo.
 * Con el video real no hace falta: el navegador trae el suyo y es mejor.
 */
import { pintar, simulacionDe } from "./escenas.ts";
import { animar } from "./reloj.ts";
import { quieto, uno, varios } from "./util.ts";

const REINICIAR = "reiniciar";

function reproductor(escena: HTMLElement): void {
  const sim = simulacionDe(escena);
  const panel = escena.closest(".escenario")!;
  const barra = uno<HTMLInputElement>("input", panel)!;
  const reloj = uno("[data-reloj]", panel)!;
  let t = 0;

  const enPausa = () => panel.classList.contains("en-pausa");
  const pausar = (si: boolean) => panel.classList.toggle("en-pausa", si);
  const mostrar = () => {
    pintar(escena, sim.dibujar(t));
    barra.value = String(t);
    barra.style.setProperty("--avance", `${(t / sim.duracion) * 100}%`);
    reloj.textContent = `0:${String(Math.floor(t)).padStart(2, "0")}`;
  };
  const reiniciar = () => {
    t = 0;
    pausar(quieto.matches);
  };

  reiniciar();
  escena.addEventListener(REINICIAR, reiniciar);
  uno("[data-pausa]", panel)!.addEventListener("click", () => pausar(!enPausa()));
  barra.addEventListener("input", () => {
    pausar(true);
    t = Math.min(Number(barra.value), sim.duracion - 0.01);
    mostrar();
  });
  animar(escena, (dt) => {
    if (!enPausa()) t = (t + dt) % sim.duracion;
    mostrar();
  });
}

export const reiniciarEn = (zona: ParentNode) => {
  for (const e of varios("[data-reproductor]", zona)) e.dispatchEvent(new Event(REINICIAR));
};
export const iniciarReproductores = () => varios("[data-reproductor]").forEach(reproductor);

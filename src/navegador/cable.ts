/*
 * Une la simulación del cable con la página: botón, textos y barra de avance.
 */
import { Cable, FASE, PLANOS, type Fase } from "../simulaciones/cable.ts";
import { dibujarCable } from "../simulaciones/dibujo-cable.ts";
import { animar } from "./reloj.ts";
import { movil, texto, uno, varios } from "./util.ts";

const PASO_CON_INVESTIGACION = 5;

/* Qué dice el botón y qué paso se lee en cada fase. */
const GUION: Record<Fase, { boton: string; paso: number }> = {
  [FASE.LISTO]: { boton: "cortar", paso: 1 },
  [FASE.BUSCANDO]: { boton: "buscando", paso: 2 },
  [FASE.RECUPERADO]: { boton: "dosCopias", paso: 2 },
  [FASE.DOS_COPIAS]: { boton: "cortar", paso: 3 },
  [FASE.SIN_PERDIDAS]: { boton: "continuar", paso: 4 },
  [FASE.FINAL]: { boton: "repetir", paso: 5 },
};
const DISCRETOS = new Set(["buscando", "repetir"]);

function conectar(zona: HTMLElement): void {
  const svg = uno<SVGElement>("svg", zona)!;
  const boton = uno<HTMLButtonElement>(".accion-cable", zona)!;
  const ultima = Number(zona.dataset["pasos"]) === PASO_CON_INVESTIGACION ? FASE.FINAL : FASE.SIN_PERDIDAS;
  let cable: Cable;
  let mostrada: Fase | undefined;

  const crear = () => {
    cable = new Cable(movil.matches ? PLANOS.vertical : PLANOS.horizontal, ultima);
    mostrada = undefined;
    svg.setAttribute("viewBox", cable.plano.ventana);
  };
  const contar = () => {
    const { paso, boton: siguiente } = GUION[cable.fase];
    const etiqueta = cable.termino ? "repetir" : siguiente;
    for (const e of varios("[data-boton]", boton)) e.hidden = e.dataset["boton"] !== etiqueta;
    for (const e of varios("[data-paso]", zona)) e.hidden = Number(e.dataset["paso"]) !== paso;
    varios(".avance i", zona).forEach((e, i) => e.classList.toggle("hecho", i < paso));
    boton.setAttribute("aria-disabled", String(cable.fase === FASE.BUSCANDO));
    boton.classList.toggle("fuerte", !DISCRETOS.has(etiqueta));
    mostrada = cable.fase;
  };

  crear();
  movil.addEventListener("change", crear);
  boton.addEventListener("click", () => cable.siguiente());
  animar(zona, (dt) => {
    cable.avanzar(dt);
    if (cable.fase !== mostrada) contar();
    svg.innerHTML = dibujarCable(cable, texto);
  });
}

export const iniciarCable = () => varios("[data-cable]").forEach(conectar);

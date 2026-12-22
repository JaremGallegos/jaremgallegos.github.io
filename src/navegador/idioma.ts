/* Botones ES / EN. El cambio es instantáneo porque los dos textos ya están en la página. */
import { guardarIdioma } from "./memoria.ts";
import { alPulsar, idioma, marcar, varios } from "./util.ts";

const actualizar = () => marcar(varios("[data-idioma]"), (b) => b.dataset["idioma"] === idioma());

export function iniciarIdioma(): void {
  alPulsar("[data-idioma]", (b) => {
    document.documentElement.lang = b.dataset["idioma"]!;
    guardarIdioma(idioma());
    actualizar();
  });
  actualizar();
}

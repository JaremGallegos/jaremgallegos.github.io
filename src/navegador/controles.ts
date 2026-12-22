/* Botones pequeños que no dependen de ninguna sección: foto, zoom, agrandar, copiar e imprimir. */
import { alPulsar, texto, uno, varios } from "./util.ts";

const ZOOM = { minimo: 75, maximo: 250, paso: 25 };
const AVISO_COPIADO = 1600;

/* En el celular no existe "pasar por encima": el mensaje de la foto sale al tocarla. */
const alternarFoto = (b: HTMLElement) => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));

function cambiarZoom(boton: HTMLElement): void {
  const zona = boton.closest<HTMLElement>(".panel, article")!;
  const salida = uno("output", zona)!;
  const pedido = parseInt(salida.textContent ?? "100") + ZOOM.paso * Number(boton.dataset["zoom"]);
  const valor = Math.max(ZOOM.minimo, Math.min(ZOOM.maximo, pedido));
  salida.textContent = `${valor}%`;
  uno(".ampliable", zona)!.style.setProperty("--zoom", String(valor / 100));
}

function agrandar(boton: HTMLElement): void {
  const zona = boton.closest("dialog") ?? document.body;
  const grande = zona.classList.toggle("grande");
  for (const b of varios("[data-agrandar]", zona)) b.setAttribute("aria-pressed", String(grande));
}

/* Mientras dice "Copiado" ignora otro clic; si no, guardaría ese aviso como texto original. */
async function copiar(boton: HTMLElement): Promise<void> {
  if (boton.dataset["ocupado"]) return;
  const etiqueta = uno("span", boton)!;
  const original = etiqueta.innerHTML;
  boton.dataset["ocupado"] = "si";
  try {
    await navigator.clipboard.writeText(boton.dataset["copiar"]!);
    etiqueta.textContent = texto("copiado");
  } catch {
    prompt("", boton.dataset["copiar"]);
  }
  setTimeout(() => {
    etiqueta.innerHTML = original;
    delete boton.dataset["ocupado"];
  }, AVISO_COPIADO);
}

/* Los estilos de impresión miran data-imprimir para saber si sale el CV o el artículo. */
function imprimir(boton: HTMLElement): void {
  document.body.dataset["imprimir"] = boton.dataset["imprimir"]!;
  print();
}

export function iniciarControles(): void {
  alPulsar("[data-foto]", alternarFoto);
  alPulsar("[data-zoom]", cambiarZoom);
  alPulsar("[data-agrandar]", agrandar);
  alPulsar("[data-copiar]", (b) => void copiar(b));
  alPulsar("[data-imprimir]", imprimir);
  addEventListener("afterprint", () => delete document.body.dataset["imprimir"]);
}

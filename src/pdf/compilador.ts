/*
 * Convierte una plantilla y unos datos en un documento: el PDF que se descarga
 * y la vista que se enseña en pantalla. Salen de la misma compilación, así que
 * no pueden decir cosas distintas.
 *
 * El resto del código solo conoce la interfaz. Que detrás haya Typst es asunto
 * de este archivo y de las plantillas.
 */
import { join } from "node:path";
import { NodeCompiler } from "@myriaddreamin/typst-ts-node-compiler";

export interface Documento { pdf: Uint8Array; vista: string }

export interface Compilador {
  documento(plantilla: string, datos: object): Documento;
}

interface Aviso { message?: string }

export class CompiladorTypst implements Compilador {
  private readonly raiz: string;
  private readonly typst: NodeCompiler;

  constructor(raiz: string) {
    this.raiz = raiz;
    this.typst = NodeCompiler.create({ workspace: raiz, fontArgs: [{ fontPaths: [join(raiz, "typst/fuentes")] }] });
  }

  /* Los datos viajan como JSON y no como código: nada de lo que escribas en un YAML se ejecuta. */
  documento(plantilla: string, datos: object): Documento {
    const resultado = this.typst.compile({
      mainFilePath: join(this.raiz, "typst/plantillas", plantilla),
      inputs: { datos: JSON.stringify(datos) },
    });
    const lugar = `typst/plantillas/${plantilla}`;
    if (!resultado.result) throw new Error(`${lugar}: ${this.mensajes(resultado.takeError()).join("\n") || "Typst no dio más detalles"}`);
    /* Typst solo avisa si falta una fuente y pone otra en su lugar. Para un CV eso es un error. */
    const sinFuente = this.mensajes(resultado.takeWarnings()).filter((m) => m.includes("unknown font"));
    if (sinFuente.length) throw new Error(`${lugar}: ${sinFuente.join("\n")}. Pon el archivo en typst/fuentes o corrige el nombre.`);
    return { pdf: this.typst.pdf(resultado.result), vista: this.typst.plainSvg(resultado.result) };
  }

  private mensajes(error: Parameters<NodeCompiler["fetchDiagnostics"]>[0] | null): string[] {
    const avisos: Aviso[] = error ? this.typst.fetchDiagnostics(error) : [];
    return [...new Set(avisos.flatMap((a) => a.message ?? []))];
  }
}

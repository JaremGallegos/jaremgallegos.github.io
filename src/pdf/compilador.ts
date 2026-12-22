/*
 * Convierte una plantilla y unos datos en un PDF.
 *
 * El resto del código solo conoce la interfaz. Que detrás haya Typst es asunto
 * de este archivo y de las plantillas.
 */
import { join } from "node:path";
import { NodeCompiler } from "@myriaddreamin/typst-ts-node-compiler";

export interface Compilador {
  pdf(plantilla: string, datos: object): Uint8Array;
}

interface Aviso { message?: string }

export class CompiladorTypst implements Compilador {
  private readonly raiz: string;
  private readonly typst: NodeCompiler;

  constructor(raiz: string) {
    this.raiz = raiz;
    this.typst = NodeCompiler.create({ workspace: raiz, fontArgs: [{ fontPaths: [join(raiz, "plantillas/fuentes")] }] });
  }

  /* Los datos viajan como JSON y no como código: nada de lo que escribas en un YAML se ejecuta. */
  pdf(plantilla: string, datos: object): Uint8Array {
    const resultado = this.typst.compile({
      mainFilePath: join(this.raiz, "plantillas", plantilla),
      inputs: { datos: JSON.stringify(datos) },
    });
    if (!resultado.result) throw new Error(`plantillas/${plantilla}: ${this.motivo(resultado.takeError())}`);
    return this.typst.pdf(resultado.result);
  }

  private motivo(error: Parameters<NodeCompiler["fetchDiagnostics"]>[0] | null): string {
    const avisos: Aviso[] = error ? this.typst.fetchDiagnostics(error) : [];
    return avisos.map((a) => a.message).filter(Boolean).join("\n") || "Typst no dio más detalles";
  }
}

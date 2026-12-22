/*
 * Estado de la simulación del cable. Aquí no se dibuja nada.
 *
 * El lector avanza de fase con el botón. La única que avanza sola es BUSCANDO,
 * porque una red caída no espera a que nadie pulse.
 */
import { largo, type Punto } from "./trazos.ts";

export const FASE = { LISTO: 0, BUSCANDO: 1, RECUPERADO: 2, DOS_COPIAS: 3, SIN_PERDIDAS: 4, FINAL: 5 } as const;
export type Fase = (typeof FASE)[keyof typeof FASE];

const VELOCIDAD = 330;
const CADA = 0.2;
export const BUSQUEDA = 3.4;
export const CAIDA = 0.6;
/* Un aviso muere este tramo antes del corte, para que no parezca que lo cruza. */
const MARGEN = 14;

type Ruta = "a" | "b";
export interface Aviso { d: number; ruta: Ruta; cae: number }
export interface Plano {
  ventana: string;
  a: Punto[];
  b: Punto[];
  corte: Punto;
  /* Distancia desde el relé hasta el corte, por la ruta A. */
  hastaCorte: number;
  rele: Punto;
  interruptor: Punto;
  red: Punto;
  avisos: Punto;
}

/*
 * Dos planos para la misma historia. Achicar el horizontal para el celular deja
 * letras de seis píxeles, así que el vertical es otro dibujo y no una escala.
 */
export const PLANOS = {
  horizontal: {
    ventana: "0 86 804 236", corte: [402, 125], hastaCorte: 312, rele: [112, 205], interruptor: [692, 205], red: [320, 212], avisos: [486, 212],
    a: [[170, 205], [230, 205], [230, 125], [574, 125], [574, 205], [634, 205]],
    b: [[170, 205], [230, 205], [230, 285], [574, 285], [574, 205], [634, 205]],
  },
  vertical: {
    ventana: "0 4 390 402", corte: [52, 205], hastaCorte: 266, rele: [195, 45], interruptor: [195, 367], red: [195, 180], avisos: [195, 262],
    a: [[195, 82], [195, 100], [52, 100], [52, 312], [195, 312], [195, 330]],
    b: [[195, 82], [195, 100], [338, 100], [338, 312], [195, 312], [195, 330]],
  },
} satisfies Record<string, Plano>;

/* Lo que el dibujo necesita saber. No puede tocar nada más, y así debe seguir. */
export interface EstadoCable {
  readonly plano: Plano;
  readonly fase: Fase;
  readonly avisos: readonly Aviso[];
  readonly desdeCorte: number;
  readonly cortado: boolean;
}

export class Cable implements EstadoCable {
  readonly plano: Plano;
  fase: Fase = FASE.LISTO;
  avisos: Aviso[] = [];
  desdeCorte = 0;
  private readonly ultima: Fase;
  private espera = 0;

  constructor(plano: Plano, ultima: Fase) {
    this.plano = plano;
    this.ultima = ultima;
  }

  get cortado(): boolean {
    return this.fase !== FASE.LISTO && this.fase !== FASE.DOS_COPIAS;
  }
  get termino(): boolean {
    return this.fase === this.ultima;
  }

  siguiente(): void {
    if (this.fase === FASE.BUSCANDO) return;
    this.fase = this.termino ? FASE.LISTO : ((this.fase + 1) as Fase);
    this.desdeCorte = 0;
    if (!this.cortado) this.avisos = [];
  }

  avanzar(dt: number): void {
    this.desdeCorte += dt;
    if (this.fase === FASE.BUSCANDO && this.desdeCorte >= BUSQUEDA) this.fase = FASE.RECUPERADO;
    this.emitir(dt);
    for (const aviso of this.avisos) this.mover(aviso, dt);
    this.avisos = this.avisos.filter((m) => m.cae < CAIDA && m.d < largo(this.plano[m.ruta]));
  }

  private rutas(): readonly Ruta[] {
    if (this.fase >= FASE.DOS_COPIAS) return ["a", "b"];
    return this.fase === FASE.RECUPERADO ? ["b"] : ["a"];
  }

  private emitir(dt: number): void {
    for (this.espera += dt; this.espera >= CADA; this.espera -= CADA)
      for (const ruta of this.rutas()) this.avisos.push({ d: 0, ruta, cae: 0 });
  }

  /*
   * Solo muere el aviso que llega al corte. El que ya lo había pasado sigue su
   * camino: cortar un cable no borra lo que ya salió por el otro lado.
   */
  private mover(aviso: Aviso, dt: number): void {
    if (aviso.cae) {
      aviso.cae += dt;
      return;
    }
    const limite = this.plano.hastaCorte - MARGEN;
    const previo = aviso.d;
    aviso.d += VELOCIDAD * dt;
    if (aviso.ruta === "a" && this.cortado && previo <= limite && aviso.d > limite) {
      aviso.d = limite;
      aviso.cae = Number.EPSILON;
    }
  }
}

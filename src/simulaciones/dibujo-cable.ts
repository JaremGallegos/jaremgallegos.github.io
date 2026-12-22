/*
 * Dibujo de la simulación del cable. Recibe el estado y no lo cambia.
 *
 * Los textos llegan por fuera para no atar el dibujo a la página ni al idioma.
 */
import { BUSQUEDA, CAIDA, FASE, type Aviso, type EstadoCable, type Plano } from "./cable.ts";
import { camino, COLOR, en, limitar, punto, type Punto } from "./trazos.ts";

export type Texto = (clave: string) => string;

const SUAVE = "#9a9fa8";
const GRUESO = 'stroke-width="3"';
/* El interruptor tarda un segundo en notar el silencio: aún recibe lo que ya venía en camino. */
const NOTA_EL_SILENCIO = 1;
const AVISOS_POR_BUSQUEDA = 50;

const letra = ([x, y]: Punto, valor: string, tamano: number, peso: number, color: string) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${tamano}" font-weight="${peso}" fill="${color}">${valor}</text>`;

const rutas = ({ plano, fase }: EstadoCable) => {
  const respaldo = fase >= FASE.RECUPERADO;
  return camino(plano.a, COLOR.linea, GRUESO) +
    camino(plano.b.slice(1, 5), respaldo ? COLOR.linea : COLOR.apagado, respaldo ? GRUESO : `${GRUESO} stroke-dasharray="5 7"`);
};

const aviso = (m: Aviso, plano: Plano) => {
  const [x, y] = en(plano[m.ruta], m.d);
  return m.cae ? punto([x + m.cae * 14, y + 190 * m.cae ** 2], 6, COLOR.rojo, 1 - m.cae / CAIDA) : punto([x, y], 6);
};

const hueco = ([x, y]: Punto) => `<circle cx="${x}" cy="${y}" r="14" fill="${COLOR.fondo}"/>`;

const cruz = ({ plano: { corte: [x, y] }, fase, desdeCorte }: EstadoCable) => {
  const reciente = fase === FASE.BUSCANDO || fase === FASE.SIN_PERDIDAS;
  const escala = reciente ? 1 + 0.7 * Math.max(0, 1 - desdeCorte / 0.35) : 1;
  return `<g transform="translate(${x} ${y}) scale(${escala.toFixed(2)})"><path d="M-10-10L10 10M10-10L-10 10" stroke="${COLOR.rojo}" stroke-width="4.5" stroke-linecap="round"/></g>`;
};

const caja = ([x, y]: Punto, nombre: string, estado: string, falla: boolean) =>
  `<rect x="${x - 62}" y="${y - 37}" width="124" height="74" rx="6" fill="#1b1e23" stroke="${falla ? COLOR.rojo : COLOR.claro}" stroke-width="2"/>` +
  letra([x, y - 5], nombre, 17, 600, COLOR.claro) + letra([x, y + 18], estado, 14, 400, falla ? COLOR.rojo : SUAVE);

const contador = ([x, y]: Punto, valor: string, nombre: string, falla: boolean) =>
  letra([x, y], valor, 38, 650, falla ? COLOR.rojo : COLOR.claro) + letra([x, y + 24], nombre, 14, 400, SUAVE);

const perdida = ({ fase, desdeCorte }: EstadoCable) =>
  fase === FASE.BUSCANDO ? limitar(desdeCorte / BUSQUEDA) : fase === FASE.RECUPERADO ? 1 : 0;

export function dibujarCable(estado: EstadoCable, texto: Texto): string {
  const { plano, cortado, avisos } = estado;
  const p = perdida(estado);
  const sinSenal = estado.fase === FASE.BUSCANDO && estado.desdeCorte > NOTA_EL_SILENCIO;
  return [
    rutas(estado),
    cortado ? hueco(plano.corte) : "",
    ...avisos.map((m) => aviso(m, plano)),
    cortado ? cruz(estado) : "",
    caja(plano.rele, texto("rele"), texto("avisa"), false),
    caja(plano.interruptor, texto("interruptor"), texto(sinSenal ? "sinSenal" : "recibe"), sinSenal),
    contador(plano.red, `${Math.round(p * 100) * 10} ms`, texto("sinRed"), p > 0),
    contador(plano.avisos, String(Math.floor(p * AVISOS_POR_BUSQUEDA)), texto("avisosPerdidos"), p > 0),
  ].join("");
}

# Portafolio de Joseph Gallegos

Sitio hecho solo con TypeScript, YAML y Markdown. Sin React ni otro framework.
El HTML se genera solo: no hay ninguno que mantener.

## Usarlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 22.18 o superior.

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:4321 y se actualiza al guardar
```

## Qué editar

| Quieres… | Edita |
|---|---|
| Nombre, cargo, foto, correo, certificaciones | `contenido/perfil.yaml` |
| Estudios | `contenido/estudios.yaml` |
| Trabajos y puestos | `contenido/experiencia.yaml` |
| Proyectos, video y documentos | `contenido/proyectos.yaml` |
| Lista de artículos e investigaciones | `contenido/articulos.yaml` |
| Texto de un artículo | `contenido/articulos/<id>.es.md` y `<id>.en.md` |
| Textos de los botones | `contenido/interfaz.yaml` |
| Fotos, videos y PDF | `archivos/` |
| Colores y letras | `src/estilos/tema.ts` |

Todo texto visible lleva dos versiones:

```yaml
cargo: { es: Técnico de redes, en: Network technician }
```

Si un texto contiene dos puntos o una coma dentro de `{ }`, ponlo entre comillas.

## Datos de ejemplo

Lo que lleva `ejemplo: true` no es información real. Mientras quede alguno, el sitio
muestra el aviso "Borrador con datos de ejemplo" y pide a los buscadores que no lo muestren.
Al reemplazar un dato, borra su `ejemplo: true`. `npm run generar` lista los que faltan.

## Publicar

1. En GitHub: **Settings → Pages → Source → GitHub Actions** (ya está activado en este repositorio).
2. Sube tus cambios a la rama `master`. Se publica solo en un par de minutos.

Si un YAML tiene un error, no se publica nada y la pestaña **Actions** dice qué corregir.

## Cómo está organizado `src/`

| Carpeta | Qué hace |
|---|---|
| `datos/` | Lee `contenido/` y comprueba que esté completo |
| `nucleo/` | Crea los elementos de la página y los iconos |
| `componentes/` | Dibuja cada parte: perfil, experiencia, proyectos, modal y artículos |
| `simulaciones/` | Animaciones y diagramas; no conocen la página |
| `estilos/` | Un archivo por sección, más computadora, celular e impresión |
| `navegador/` | Lo que ocurre al pulsar; un archivo por tarea |

## Reglas del código

Sigue los principios SOLID, aplicados así:

- **Una responsabilidad por archivo.** `navegador/principal.ts` solo enciende las piezas.
- **Se amplía sin tocar lo demás.** Una simulación nueva es su archivo y una línea en
  `simulaciones/indice.ts`. Un tipo de documento nuevo va en el esquema y en `componentes/documentos.ts`.
- **Todas las simulaciones cumplen el mismo contrato** (`Simulacion`) y son intercambiables.
- **Cada componente recibe solo lo que dibuja**, no todo el contenido.
- **La carga depende de un `Lector`**, no del disco. Solo `generar.ts` elige cuál.

Los comentarios van en bloque, antes del código, y explican **por qué**. Lo que hace una línea
lo dice la línea; si necesita un comentario para entenderse, reescríbela.

## Antes de subir archivos

El repositorio es público. No subas direcciones IP, contraseñas, ubicaciones ni nombres de
clientes: aunque borres el archivo después, queda en el historial.

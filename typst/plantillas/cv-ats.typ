/*
 * CV en formato ATS.
 *
 * Un ATS es el programa que lee los CV antes que una persona. Entiende texto
 * corrido y títulos de siempre. No entiende columnas, tablas, iconos ni barras
 * de nivel: lo que pongas ahí se pierde o sale mezclado. Por eso es sobrio, y
 * por eso debe seguir así.
 *
 * Los datos llegan preparados. Letra, márgenes, colores y secciones se cambian
 * en typst/cv.yaml, no aquí.
 */
#let d = json(bytes(sys.inputs.datos))
#let e = d.estilo

#set document(title: d.nombre + " - " + d.cargo, author: d.nombre, keywords: d.claves)
#set page(paper: e.pagina.papel, margin: (x: e.pagina.margenLateral * 1cm, y: e.pagina.margenVertical * 1cm))
// Sin ligaduras: "fi" como una sola letra llega roto a algunos lectores.
#set text(font: e.letra.familia, size: e.letra.tamano * 1pt, fill: rgb(e.color.texto), lang: d.idioma, ligatures: false, hyphenate: false)
#set par(leading: 0.62em, spacing: 0.75em)
#set list(marker: [•], indent: 0.2em, body-indent: 0.6em, spacing: 0.62em)

#show heading.where(level: 1): it => block(above: 0pt, below: 0.55em, text(size: e.letra.tamanoNombre * 1pt, weight: "bold", it.body))
#show heading.where(level: 2): it => block(above: 1.5em, below: 0.8em, sticky: true, {
  text(size: 1.1 * e.letra.tamano * 1pt, weight: "bold", upper(it.body))
  v(-0.55em)
  line(length: 100%, stroke: 0.6pt + rgb(e.color.linea))
})
#show heading.where(level: 3): it => block(above: 1.1em, below: 0.5em, sticky: true, text(size: 1.05 * e.letra.tamano * 1pt, weight: "bold", it.body))

#let entrada(x) = {
  heading(level: 3, x.titulo)
  let linea = (x.lugar, x.periodo).filter(v => v != "").join(" | ")
  if linea != none [#linea \ ]
  if x.puntos.len() > 0 { list(..x.puntos) }
}

// Una sección dice de qué forma es y aquí se dibuja esa forma.
#let formas = (
  parrafo: v => par(v),
  entradas: v => v.map(entrada).join(),
  lista: v => list(..v),
  seguido: v => par(v.join(", ")),
)

= #d.nombre
#text(size: 1.15 * e.letra.tamano * 1pt, weight: 600, d.cargo)

#d.contacto.map(c => link(c.enlace, c.texto)).join(" | ")

#for s in d.secciones {
  heading(level: 2, s.titulo)
  formas.at(s.forma)(s.contenido)
}

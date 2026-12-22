/*
 * Artículo o investigación en PDF.
 *
 * Es la versión fija, la que se cita. Lleva autor, año, DOI y número de página,
 * porque sin eso nadie puede citarla bien.
 *
 * Letra, márgenes y colores se cambian en typst/articulo.yaml, no aquí.
 */
#import "markdown.typ": dibujar
#let d = json(bytes(sys.inputs.datos))
#let t = d.textos
#let e = d.estilo
#let gris = rgb(e.color.suave)
#let titulos = e.letra.titulos
#let base = e.letra.tamano * 1pt

#set document(title: d.titulo, author: d.autor)
#set page(
  paper: e.pagina.papel, margin: (x: e.pagina.margenLateral * 1cm, y: e.pagina.margenVertical * 1cm),
  header: context if counter(page).get().first() > 1 {
    set text(font: titulos, size: 8pt, fill: gris)
    [#d.autor #h(1fr) #d.titulo]
  },
  footer: context {
    set text(font: titulos, size: 8pt, fill: gris)
    [#if d.doi != "" [DOI #link("https://doi.org/" + d.doi, d.doi)] #if d.borrador { t.borrador } #h(1fr) #counter(page).display("1 / 1", both: true)]
  },
)
#set text(font: e.letra.texto, size: base, lang: d.idioma)
#set par(justify: e.justificar, leading: 0.72em, spacing: 1.1em)
#show heading: set text(font: titulos, weight: "bold")
#show heading.where(level: 1): it => block(above: 1.8em, below: 0.9em, sticky: true, text(size: 1.33 * base, it.body))
#show heading.where(level: 2): it => block(above: 1.7em, below: 0.8em, sticky: true, text(size: 1.19 * base, it.body))
#show heading.where(level: 3): it => block(above: 1.4em, below: 0.7em, sticky: true, text(size: 1.05 * base, it.body))
#show raw: set text(size: 9pt)
#show list: set block(above: 1em, below: 1.2em)
#show enum: set block(above: 1em, below: 1.2em)

#{
  set par(justify: false, leading: 0.5em)
  text(font: titulos, size: 9pt, fill: gris, d.clase)
  v(0.2em)
  title(text(font: titulos, size: e.letra.tamanoTitulo * 1pt, weight: "bold", hyphenate: false, d.titulo))
  v(0.3em)
  text(font: titulos, size: 10pt)[#d.autor \ #text(fill: gris)[#d.anio]]
  v(0.6em)
  line(length: 100%, stroke: 0.6pt + rgb("#c3c6cd"))
  v(0.6em)
}

#d.cuerpo.map(dibujar).join()

#if d.investigacion != none {
  let v = d.investigacion
  pagebreak(weak: true)
  heading(level: 1, t.operativa)
  table(
    columns: (auto, 1fr), stroke: none, inset: (x: 0pt, y: 4pt), column-gutter: 1.4em,
    ..v.datos.map(f => (text(font: titulos, size: 9pt, fill: gris, f.nombre), f.valor)).flatten(),
  )
  for e in v.etapas {
    heading(level: 2, e.nombre)
    par(e.texto)
    if e.medidas.len() > 0 {
      table(
        columns: 2, stroke: 0.5pt + rgb("#b9bdc4"), inset: 8pt,
        ..e.medidas.map(m => [#text(font: titulos, size: 9pt, fill: gris, m.nombre) \ #text(font: titulos, size: 15pt, weight: "bold", m.valor) #m.unidad]),
      )
    }
  }
}

#if d.cita != "" {
  v(1.6em)
  block(width: 100%, fill: rgb(e.color.fondo), radius: 3pt, inset: 11pt, breakable: false, {
  set par(justify: false)
  set text(font: titulos, size: 9pt)
  strong(t.citar)
  linebreak()
  d.cita
})
}

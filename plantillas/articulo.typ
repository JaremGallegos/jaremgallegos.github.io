/*
 * Artículo o investigación en PDF.
 *
 * Es la versión fija, la que se cita. Lleva autor, año, DOI y número de página,
 * porque sin eso nadie puede citarla bien.
 */
#import "markdown.typ": dibujar
#let d = json(bytes(sys.inputs.datos))
#let t = d.textos
#let gris = rgb("#5b606a")

#set document(title: d.titulo, author: d.autor)
#set page(
  paper: "a4", margin: (x: 2.6cm, top: 2.6cm, bottom: 2.4cm),
  header: context if counter(page).get().first() > 1 {
    set text(font: "Archivo", size: 8pt, fill: gris)
    [#d.autor #h(1fr) #d.titulo]
  },
  footer: context {
    set text(font: "Archivo", size: 8pt, fill: gris)
    [#if d.doi != "" [DOI #link("https://doi.org/" + d.doi, d.doi)] #if d.borrador { t.borrador } #h(1fr) #counter(page).display("1 / 1", both: true)]
  },
)
#set text(font: "Source Serif 4", size: 10.5pt, lang: d.idioma)
#set par(justify: true, leading: 0.72em, spacing: 1.1em)
#show heading: set text(font: "Archivo", weight: "bold")
#show heading.where(level: 1): it => block(above: 1.8em, below: 0.9em, sticky: true, text(size: 14pt, it.body))
#show heading.where(level: 2): it => block(above: 1.7em, below: 0.8em, sticky: true, text(size: 12.5pt, it.body))
#show heading.where(level: 3): it => block(above: 1.4em, below: 0.7em, sticky: true, text(size: 11pt, it.body))
#show raw: set text(size: 9pt)
#show list: set block(above: 1em, below: 1.2em)
#show enum: set block(above: 1em, below: 1.2em)

#{
  set par(justify: false, leading: 0.5em)
  text(font: "Archivo", size: 9pt, fill: gris, d.clase)
  v(0.2em)
  title(text(font: "Archivo", size: 22pt, weight: "bold", hyphenate: false, d.titulo))
  v(0.3em)
  text(font: "Archivo", size: 10pt)[#d.autor \ #text(fill: gris)[#d.anio]]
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
    ..v.datos.map(f => (text(font: "Archivo", size: 9pt, fill: gris, f.nombre), f.valor)).flatten(),
  )
  for e in v.etapas {
    heading(level: 2, e.nombre)
    par(e.texto)
    if e.medidas.len() > 0 {
      table(
        columns: 2, stroke: 0.5pt + rgb("#b9bdc4"), inset: 8pt,
        ..e.medidas.map(m => [#text(font: "Archivo", size: 9pt, fill: gris, m.nombre) \ #text(font: "Archivo", size: 15pt, weight: "bold", m.valor) #m.unidad]),
      )
    }
  }
}

#v(1.6em)
#block(width: 100%, fill: rgb("#f1f2f4"), radius: 3pt, inset: 11pt, breakable: false, {
  set par(justify: false)
  set text(font: "Archivo", size: 9pt)
  strong(t.citar)
  linebreak()
  d.cita
})

/*
 * CV en formato ATS.
 *
 * Un ATS es el programa que lee los CV antes que una persona. Entiende texto
 * corrido y títulos de siempre. No entiende columnas, tablas, iconos ni barras
 * de nivel: lo que pongas ahí se pierde o sale mezclado. Por eso es sobrio, y
 * por eso debe seguir así.
 */
#let d = json(bytes(sys.inputs.datos))
#let t = d.titulos

#set document(title: d.nombre + " - " + d.cargo, author: d.nombre, keywords: d.claves)
#set page(paper: "a4", margin: (x: 2cm, y: 1.8cm))
// Sin ligaduras: "fi" como una sola letra llega roto a algunos lectores.
#set text(font: "Archivo", size: 10pt, lang: d.idioma, ligatures: false, hyphenate: false)
#set par(leading: 0.62em, spacing: 0.75em)
#set list(marker: [•], indent: 0.2em, body-indent: 0.6em, spacing: 0.62em)
#show link: set text(fill: rgb("#1a1a1a"))

#show heading.where(level: 1): it => block(above: 0pt, below: 0.55em, text(size: 21pt, weight: "bold", it.body))
#show heading.where(level: 2): it => block(above: 1.5em, below: 0.8em, sticky: true, {
  text(size: 11pt, weight: "bold", upper(it.body))
  v(-0.55em)
  line(length: 100%, stroke: 0.6pt + rgb("#888888"))
})
#show heading.where(level: 3): it => block(above: 1.1em, below: 0.5em, sticky: true, text(size: 10.5pt, weight: "bold", it.body))

#let seccion(titulo, lista, dibujar) = if lista.len() > 0 {
  heading(level: 2, titulo)
  lista.map(dibujar).join()
}
#let entrada(e) = {
  heading(level: 3, e.titulo)
  let linea = (e.lugar, e.periodo).filter(x => x != "").join(" | ")
  if linea != none [#linea \ ]
  if e.puntos.len() > 0 { list(..e.puntos) }
}

= #d.nombre
#text(size: 11.5pt, weight: 600, d.cargo)

#link("mailto:" + d.correo, d.correo) | #link(d.linkedin, d.linkedin.replace("https://www.", "").trim("/", at: end)) | #link(d.github, d.github.replace("https://", ""))

#if d.resumen != "" {
  heading(level: 2, t.resumen)
  par(d.resumen)
}
#seccion(t.experiencia, d.experiencia, entrada)
#seccion(t.proyectos, d.proyectos, entrada)
#seccion(t.estudios, d.estudios, entrada)
#if d.certificaciones.len() > 0 {
  heading(level: 2, t.certificaciones)
  list(..d.certificaciones)
}
#if d.habilidades.len() > 0 {
  heading(level: 2, t.habilidades)
  par(d.habilidades.join(", "))
}

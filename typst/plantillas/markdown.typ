/*
 * Dibuja en Typst un Markdown ya separado en piezas.
 *
 * Recibe datos, nunca código: un "#" o un "$" escritos en un artículo se ven
 * como texto y no se ejecutan.
 */
#let dibujar(n) = {
  let hijos(clave: "tokens") = n.at(clave, default: ()).map(dibujar).join()
  let texto = n.at("text", default: "")
  if n.type == "paragraph" {
    // Una figura no cabe dentro de un párrafo: Typst la descarta sin avisar.
    if n.tokens.any(x => x.type == "image") { hijos() } else { par(hijos()) }
  }
  else if n.type == "heading" { heading(level: calc.min(n.depth, 4), hijos()) }
  else if n.type == "text" { if "tokens" in n { hijos() } else { text(texto) } }
  else if n.type == "escape" { text(texto) }
  else if n.type == "strong" { strong(hijos()) }
  else if n.type == "em" { emph(hijos()) }
  else if n.type == "del" { strike(hijos()) }
  else if n.type == "codespan" { raw(texto) }
  else if n.type == "code" {
    block(width: 100%, fill: rgb("#f1f2f4"), radius: 3pt, inset: 9pt, raw(texto, block: true, lang: n.at("lang", default: none)))
  }
  else if n.type == "link" { link(n.href, underline(hijos())) }
  else if n.type == "image" { figure(image("/archivos/" + n.href, alt: texto, width: 85%), caption: texto) }
  else if n.type == "blockquote" { quote(block: true, hijos()) }
  else if n.type == "list" {
    let puntos = n.items.map(i => i.tokens.map(dibujar).join())
    if n.ordered { enum(..puntos, start: int(n.start)) } else { list(..puntos) }
  }
  else if n.type == "table" {
    let celda(c) = c.tokens.map(dibujar).join()
    table(
      columns: n.header.len(), stroke: 0.5pt + rgb("#b9bdc4"), inset: 6pt,
      table.header(..n.header.map(c => strong(celda(c)))), ..n.rows.flatten().map(celda),
    )
  }
  else if n.type == "hr" { line(length: 100%, stroke: 0.5pt + rgb("#b9bdc4")) }
  else if n.type == "br" { linebreak() }
  else if n.type == "space" or n.type == "html" { none }
  else { panic("El PDF no sabe dibujar esta parte del Markdown: " + n.type) }
}

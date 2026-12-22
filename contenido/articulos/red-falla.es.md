*Una red de oficina puede tardar un segundo en recuperarse y nadie lo nota. En una subestación, ese segundo es demasiado tarde.*

Cuando un relé detecta una falla eléctrica, avisa a los demás por la red. IEC 61850 pide que los mensajes de disparo más críticos lleguen en unos 3 milisegundos. Los mecanismos clásicos, como RSTP, primero descubren que un enlace cayó y después buscan otro camino. Mientras buscan, el mensaje se pierde.

## No recuperarse: no llegar a caer

PRP y HSR, definidos en IEC 62439-3, cambian la pregunta. En lugar de reaccionar a la falla, envían cada trama dos veces, por dos caminos distintos y al mismo tiempo. El receptor usa la primera que llega y descarta la copia.

## El precio de los cero milisegundos

PRP exige duplicar la red completa. HSR evita ese gasto con un anillo, pero cada equipo debe reenviar el tráfico de los demás, y eso reduce el ancho de banda disponible.

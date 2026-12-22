*An office network can take a second to recover and nobody notices. In a substation, that second is too late.*

When a relay detects an electrical fault, it warns the others over the network. IEC 61850 asks for the most critical trip messages to arrive in about 3 milliseconds. Classic mechanisms such as RSTP first find out that a link is down and then look for another path. While they look, the message is lost.

## Not recovering: never going down

PRP and HSR, defined in IEC 62439-3, change the question. Instead of reacting to the failure, they send every frame twice, over two different paths and at the same time. The receiver uses the first one to arrive and discards the copy.

## The price of zero milliseconds

PRP requires duplicating the whole network. HSR avoids that cost with a ring, but every device must forward everyone else's traffic, and that reduces the available bandwidth.

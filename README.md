# El Monstruo

Karaoke con videos de YouTube, cola de cantantes y animador de festival.

**Abrir:** https://pablomauch.github.io/el-monstruo/

1. Abre el enlace en Chrome, en un PC conectado al TV, con tu cuenta de YouTube iniciada.
2. Con el TV conectado como pantalla extendida, aprieta «Mostrar también en el TV» (la primera vez) y luego «Entrar al festival»: el TV queda con el escenario y el PC con el panel.
3. La primera vez, aprieta «Armar el catálogo» (pide una clave gratuita de YouTube). Después elige un tema de la carta, escribe quién canta y agrégalo a la cola. Luego aprieta «Empezar el festival».

Los invitados escanean el QR del TV o del panel y desde su celular piden temas, mandan pancartas, reaccionan y votan el veredicto (`cel.html`). El panel tiene que estar abierto. Demostración sin PC: `cel.html#demo`.

La cola, los nombres y el catálogo se guardan solo en el navegador.

Versión 0.17.0

Sonidos: grabaciones de dominio público (CC0) de VSCO 2 CE, VCSL, Virtuosity Drums y Growlybass. Conexión de celulares: PeerJS. Códigos QR: qrcode-generator (ambos MIT).

`pancartas.js` es un módulo opcional: si se borra, la app funciona igual, sin pancartas del público.

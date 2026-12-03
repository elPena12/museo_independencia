# El cronista de 1810

Juego educativo web del **Museo de la Independencia Casa del Florero** (Bogotá). Eres aprendiz de cronista: recorres la casa, examinas sus 50 obras y superas un minijuego por cada una para documentarlas en tu bitácora.

Proyecto académico de la asignatura Historia y Cultura Ciudadana, Universidad Distrital Francisco José de Caldas. Hecho solo con HTML, CSS y JavaScript (módulos ES), sin frameworks, librerías ni CDN.

## Cómo se juega

1. Escribe tu nombre (opcional) y pulsa **Comenzar recorrido**.
2. Camina por las salas. Acércate a un cuadro hasta que brille y examínalo para ver su ficha.
3. Pulsa **Jugar** y supera el reto de la obra. Ganas monedas y hasta 3 estrellas; puedes repetirlo para mejorar.
4. Al llegar al 35, 70 y 100 % del recorrido preséntate al **Cabildo abierto** para abrir nuevas salas.

| | Computador | Celular |
|---|---|---|
| Caminar | Flechas o W A S D | Joystick abajo a la izquierda |
| Examinar | E, Espacio o Enter | Botón redondo abajo a la derecha |
| Pausa | Esc o botón ☰ | Botón ☰ |

## Las 5 salas

1. **Patio colonial**: Bogotá colonial y escenas de la época. Abierta desde el inicio.
2. **Capilla**: arte religioso y objetos. Abierta desde el inicio.
3. **Tienda de Llorente**: el 20 de julio de 1810. Se abre al aprobar el Cabildo del 35 %.
4. **Sala de armas**: la guerra de Independencia y sus protagonistas. Se abre al aprobar el Cabildo del 35 %.
5. **Archivo**: memoria, documentos y símbolos. Se abre al aprobar el Cabildo del 70 %.

Cada sala tiene su propia música (3 canciones que se turnan). El botón de sonido del HUD la silencia.

## Los 8 minijuegos

1. **Ojo de curador**: encuentra detalles en la pintura antes de que se acabe el minuto (con pistas).
2. **Taller del restaurador**: limpia el polvo de la obra y luego arma el rompecabezas.
3. **Carrera por Santafé**: corredor lateral; salta guardias y barriles y recoge objetos con datos.
4. **El mensajero**: lleva un documento por un laberinto de calles esquivando patrullas.
5. **La imprenta**: juego de ritmo; imprime una frase tocando las letras en su carril.
6. **Galería de parejas**: memoria de 4 a 6 parejas.
7. **Línea de tiempo viva**: ordena hechos del más antiguo al más reciente.
8. **Código secreto**: descifra un mensaje cifrado por sustitución.

Ningún reto se pierde para siempre: si fallas, sigues intentando y solo bajan las estrellas.

## Cabildos abiertos (35, 70 y 100 %)

Cuestionario de 5 preguntas tomadas solo de las obras que ya documentaste. Se aprueba con 3 correctas; si no, puedes repetirlo con otras preguntas sin perder avance.

- **35 %, Cabildo del 20 de julio**: abre la Tienda de Llorente y la Sala de armas.
- **70 %, Juramento del Acta**: abre el Archivo.
- **100 %, Examen del cronista**: entrega el Diploma de Cronista de 1810 (imprimible).

Recompensas: 10 monedas por obra, 5 por estrella y 50 por cada Cabildo aprobado, además de insignias.

## Bitácora del cronista

Informe con obras completadas (total y por sala), estrellas, monedas, insignias ganadas y por ganar, Cabildos con nota e intentos, barra de progreso y tiempo jugado. Tiene **Imprimir / Guardar PDF** y **Reiniciar recorrido** (con confirmación). El avance se guarda en el navegador (`localStorage`, clave `cronista1810.v1`).

## Cómo correrlo localmente

Los módulos ES no funcionan abriendo `index.html` con `file://`; hay que servir la carpeta con un servidor estático. Por ejemplo, desde esta carpeta:

```
python3 -m http.server 8000
```

y abrir `http://localhost:8000/`. Funciona también en GitHub Pages desde una subcarpeta (todas las rutas son relativas).

## Modo de prueba para el profesor

Agrega `?demo=1` a la dirección (`http://localhost:8000/?demo=1`). En el menú de pausa aparece **Completar obra cercana**, que documenta con 3 estrellas la obra pendiente más cercana, para llegar rápido a los Cabildos. En la consola queda `window.cronistaDemo` (por ejemplo, `cronistaDemo.completeMany(18)`).

## Estructura de carpetas

```
index.html          juego
acerca.html         página "Sobre el proyecto"
css/                game.css (juego, HUD, ventanas, impresión) y minigames.css
js/game.js          punto de entrada
js/world/           mundo 2D: motor, salas, jugador y controles
js/core/            estado y guardado, progreso, recompensas y Cabildos
js/ui/              HUD, fichas, bitácora, menús, diploma y audio
js/games/           un archivo por minijuego y su registro (index.js)
js/data/            works.js (50 obras) y salas.js (5 salas y música)
assets/artworks/    imágenes de las obras
assets/sounds/      música de cada sala
legacy/             versión anterior del sitio (no se usa)
```

## Créditos

Integrantes:

- Cristiam Danilo Montoya Hurtado
- Santiago Salcedo Navarro
- Juan Felipe Fuentes Jimenez
- Juan Diego Peña Valderrama

Fuentes: fichas de las obras del Museo de la Independencia Casa del Florero en Google Arts & Culture.

## Eventos nuevos: advertencia y portal del florero

- Durante una partida sin diploma, «Salir del juego» (menú de pausa) y los enlaces de salida muestran una confirmación personalizada. La salida del menú lleva a `acerca.html`. El cierre de pestaña, recarga y navegación externa desde el navegador usan `beforeunload`, cuyo texto y botones son controlados por el navegador; no se garantiza en todos los dispositivos.
- Al alcanzar al menos 35 % de obras documentadas, después de cerrar la ficha de la obra, se reproduce una escena simbólica del florero. Tras abrirse el portal hay cinco segundos para elegir continuar en el museo o viajar al sitio externo; por defecto se viaja automáticamente. El Cabildo sigue disponible y no se aprueba automáticamente.
- `floreroPortalSeen` se guarda en la partida existente (`cronista1810.v1`), evita repetir el evento al volver y se reinicia al comenzar una partida nueva. Las partidas previas sin este campo son compatibles.
- Prueba rápida: abre `index.html?demo=1` mediante un servidor HTTP, comienza una partida nueva y ejecuta `cronistaDemo.completeMany(18)` en la consola. Para la advertencia, pulsa Escape y elige «Salir del juego».

# 🔤 Hangman Game Web

Versión web de **Ahorcado (Hangman Game)**, migrada desde su edición de escritorio hacia **HTML5 Canvas** y **JavaScript con módulos ES**, sin dependencias ni paso de *build*. Se ejecuta 100 % en el navegador y está pensada para desplegarse como sitio estático en **GitHub Pages** e integrarse al portal de juegos de `SebaB29`.

🌐 **Demo en vivo:** https://sebab29.github.io/hangman-game-web/

---

## ✨ Características

- **Diccionario amplio en español:** más de 56.000 palabras cargadas sin depender de un backend propio.
- **Estética arcade neón:** visor con *scanlines* sutiles, casilleros luminosos auto-escalables para palabras largas, barra de vidas en el *canvas* y fichas de letras usadas en verde (acierto) o rojo (fallo).
- **Tensión visual progresiva:** el dibujo del ahorcado evoluciona hasta 7 fallos, cambiando el acento de color hacia alerta y mostrando la expresión final al perder.
- **Racha y rejugabilidad:** seguimiento de racha actual en partida y transiciones rápidas entre rondas desde los *overlays*.
- **Ranking local persistente:** récords guardados en el navegador mediante `localStorage` con visualización de mejor puntaje y listado personal.
- **Arquitectura modular:** lógica de juego separada de la interfaz y verificable con pruebas unitarias.

---

## 🏆 Reglas y puntaje

Adiviná la palabra secreta letra por letra antes de alcanzar el límite de fallos (`MAX_FAILS = 7`). Cada acierto revela los casilleros correspondientes; si completás la palabra ganás la ronda y sumás a tu racha, y si agotás los intentos se revela la palabra final.

---

## 🎮 Controles

| Tecla / Control | Acción |
|---|---|
| `A`–`Z` / `Ñ` | Probar una letra |
| `Esc` | Volver al menú |

---

## 📁 Estructura del proyecto

```text
hangman-game-web/
├── index.html          # Estructura del gabinete, overlays y panel lateral
├── css/
│   └── style.css       # Estilos arcade neón, placas y diseño responsive
├── js/
│   ├── app.js          # Punto de entrada de la aplicación
│   ├── main.js         # Pantallas, eventos de teclado y coordinación UI
│   ├── game.js         # Estado y reglas de la partida (sin DOM)
│   ├── renderer.js     # Renderizado del HUD, horca, casilleros y letras usadas
│   ├── scores.js       # Lectura, ordenamiento y guardado en localStorage
│   ├── words.js        # Diccionario y selección de palabras en español
│   └── constants.js    # Límites, dimensiones de canvas y claves de storage
├── tests/
│   ├── game.test.js    # Pruebas de reglas, aciertos, fallos y victoria/derrota
│   └── scores.test.js  # Pruebas del ranking local
├── package.json        # Scripts de servidor local y pruebas
└── README.md           # Documentación del repositorio
```

---

## 🚀 Puesta en marcha y pruebas

| Requisito | Uso |
|---|---|
| Navegador moderno | Ejecutar el juego en local o desde GitHub Pages |
| Node.js 18+ | Ejecutar la suite de pruebas unitarias |

```bash
# Levantar servidor estático local
npm start

# Ejecutar pruebas unitarias
npm test
```

---

## 📄 Licencia

MIT.

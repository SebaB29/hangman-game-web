# 🏴‍☠️ Hangman Web

Versión web del **Ahorcado**: adiviná la palabra oculta letra por letra antes de quedarte sin intentos. Portado desde la versión de escritorio en Python (gamelib) a JavaScript y HTML5 Canvas, con un diccionario de más de 56.000 palabras. Sin dependencias ni proceso de build: son archivos estáticos que se pueden abrir directamente o desplegar en GitHub Pages.

## 🧩 Reglas

- Se elige una palabra al azar. Las letras aparecen ocultas (`_`).
- Escribí una letra: si está en la palabra, se revelan todas sus posiciones. Si no está, suma un fallo y se dibuja una parte del ahorcado.
- Repetir una letra ya usada no suma fallos.
- Tenés **7 fallos**. Adivinar todas las letras gana la palabra.
- Una **partida** es una racha de palabras ganadas seguidas. Termina al perder una palabra, y ahí se puede guardar la racha en el ranking.

## 🎮 Controles

| Entrada       | Acción                              |
|---------------|-------------------------------------|
| Letras (A–Z, Ñ) | Probar una letra                  |
| Esc           | Salir al menú (sin guardar)         |

Las letras acentuadas se comparan sin acento: escribir `N` o `Ñ` acierta la N de `NIÑO`.

## 🏆 Puntaje

El puntaje es la **racha**: cuántas palabras seguidas ganaste antes de perder. Al perder, la racha se puede guardar con un nombre (máx. 5 caracteres). El ranking local guarda las 10 mejores rachas, y la mejor se muestra en el menú y en el panel lateral.

## 📁 Estructura

```text
hangman-game-web/
├── index.html          # Página principal
├── css/style.css       # Estilos
├── js/
│   ├── app.js          # Arranque
│   ├── main.js         # Pantallas, partida y entrada
│   ├── game.js         # Reglas de una palabra (sin DOM)
│   ├── renderer.js     # Dibujo del ahorcado en canvas
│   ├── scores.js       # Ranking local (localStorage)
│   ├── words.js        # Diccionario (resources/palabras.py del original)
│   └── constants.js    # Constantes (fallos, claves, colores)
└── tests/
    ├── game.test.js    # Pruebas de las reglas
    └── scores.test.js  # Pruebas del ranking
```

## 🚀 Puesta en marcha

Requisitos: un navegador moderno. Para las pruebas, Node.js 18 o superior.

```bash
npm start            # http://localhost:8000
npm test
```

## 🌐 Despliegue en GitHub Pages

1. En el repositorio, ir a **Settings → Pages**.
2. En **Build and deployment → Source**, elegir **Deploy from a branch**.
3. Elegir la rama **main** y la carpeta **/ (root)**, y guardar.

Cada push a `main` actualiza el sitio.

## 🛠️ Tecnologías

- HTML5 Canvas y JavaScript con módulos ES (sin frameworks)
- `node:test` para las pruebas unitarias

## 📄 Licencia

MIT.

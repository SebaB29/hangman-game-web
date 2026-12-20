# 🤝 Contribuir a Hangman Game Web

¡Gracias por sumarte! Este proyecto se mantiene liviano, estático y fácil de probar.

## 🛠️ Entorno local

1. Cloná el repositorio y entrá a la carpeta:
   ```bash
   git clone https://github.com/SebaB29/hangman-game-web.git
   cd hangman-game-web
   ```
2. Probá el juego en el navegador con `npm start` y ejecutá las pruebas antes de abrir un PR:
   ```bash
   npm test
   ```

## 🌿 Ramas, commits y arquitectura

- **Rama base:** creá tus ramas desde `main` (por ejemplo `feat/teclado-pantalla` o `fix/ajuste-palabras-largas`) y abrí un Pull Request hacia `main`.
- **Commits:** usá mensajes claros y breves en español (por ejemplo `feat: agrega teclado virtual`, `fix: corrige acentos en palabras`, `docs: actualiza README`).
- **Separación de capas:** mantené las reglas del juego en `js/game.js` sin acoplarlas al DOM; los cambios visuales deben respetar los `id` y contratos que espera `js/main.js`.
- **Sin dependencias innecesarias:** conservá el enfoque de módulos ES nativos sin *bundlers*.

## 🐛 Reportar bugs o proponer ideas

- Abrí un **Issue** indicando los pasos para reproducir, el navegador/SO y, si aplica, una captura de pantalla.
- Para cambios visuales o de *responsive*, incluí comparaciones antes/después en escritorio y móvil.

## 📬 Enviar un Pull Request

1. Asegurate de que `npm test` pase sin errores.
2. Completá la plantilla de PR (`PULL_REQUEST_TEMPLATE.md`) con el alcance y las verificaciones realizadas.

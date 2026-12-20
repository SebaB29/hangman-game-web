// Constantes del juego. Equivalentes a graphics/inter_grafica.py y src/ahorcado.py del proyecto original.

export const CANVAS_SIZE = 500;

// Fallos que terminan la partida (perder_partida() del original).
export const MAX_FAILS = 7;

// Carácter que representa una letra oculta (LETRA_OCULTA del original).
export const HIDDEN = "_";

// Ranking local (localStorage). Prefijo "hangman." para no colisionar con otros juegos del portal.
export const MAX_NAME_LENGTH = 5;
export const TOP_SCORES = 10;
export const RECORDS_KEY = "hangman.localRecords";
export const GAME_VERSION = "1.0.0";

export const COLOURS = {
  background: "#000000",
  text: "#FFFFFF",
  muted: "#BBBBBB",
  message: "#FFD700",
  body: "#FFFFFF",
};

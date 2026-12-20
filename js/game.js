import { HIDDEN, MAX_FAILS } from "./constants.js";

export const STATUS = {
  PLAYING: "playing",
  WON: "won",
  LOST: "lost",
};

// Quita acentos, diéresis y la ñ, y pasa a mayúsculas. Equivale a cambiar_letras() del original,
// pero también cubre las mayúsculas acentuadas (Á, É…) que el original dejaba sin cambiar.
export function normalize(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
}

// Elige una palabra al azar de la lista (elegir_palabra() del original).
export function pickWord(words, random = Math.random) {
  return normalize(words[Math.floor(random() * words.length)]);
}

const isLetter = (text) => /^\p{L}$/u.test(text);

// Estado de una partida de una palabra. No sabe nada de la pantalla.
// Equivalente a src/ahorcado.py y src/letra.py.
export class Hangman {
  constructor(word) {
    this.word = word;
    // Las letras se ocultan; cualquier otro carácter se muestra desde el inicio.
    this.revealed = Array.from(word, (c) => (isLetter(c) ? HIDDEN : c));
    this.fails = 0;
    this.used = [];
    this.message = null;
    this.status = STATUS.PLAYING;
  }

  // Procesa una letra escrita por el jugador (comprobar_letra() del original).
  guess(input) {
    if (this.status !== STATUS.PLAYING) return;

    if (!isLetter(input)) {
      this.message = "Ingrese una letra";
      return;
    }

    const letter = normalize(input);
    if (this.used.includes(letter)) {
      this.message = `La letra '${letter}' ya fue utilizada`;
      return;
    }
    this.used.push(letter);

    if (this.word.includes(letter)) {
      for (let i = 0; i < this.word.length; i++) {
        if (this.word[i] === letter) this.revealed[i] = letter;
      }
      this.message = null;
      if (!this.revealed.includes(HIDDEN)) this.status = STATUS.WON;
    } else {
      this.fails += 1;
      this.message = `La letra ${letter} no esta en la palabra`;
      if (this.fails >= MAX_FAILS) this.status = STATUS.LOST;
    }
  }
}

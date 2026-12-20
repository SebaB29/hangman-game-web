import { test } from "node:test";
import assert from "node:assert/strict";

import { Hangman, normalize, pickWord, STATUS } from "../js/game.js";
import { MAX_FAILS } from "../js/constants.js";
import { PALABRAS } from "../js/words.js";

test("normalize quita acentos, diéresis y ñ, y pasa a mayúsculas", () => {
  assert.equal(normalize("árbol"), "ARBOL");
  assert.equal(normalize("pingüino"), "PINGUINO");
  assert.equal(normalize("niño"), "NINO");
  assert.equal(normalize("Ñandú"), "NANDU");
  assert.equal(normalize("Ámbar"), "AMBAR", "también las mayúsculas acentuadas");
});

test("pickWord elige una palabra normalizada de la lista", () => {
  assert.equal(pickWord(["árbol", "casa"], () => 0), "ARBOL");
  assert.equal(pickWord(["árbol", "casa"], () => 0.99), "CASA");
});

test("la lista tiene las palabras del original y todas son texto", () => {
  assert.equal(PALABRAS.length, 56329);
  assert.ok(PALABRAS.every((w) => typeof w === "string" && w.length > 0));
});

test("la palabra empieza oculta, con una casilla por letra", () => {
  const game = new Hangman("CASA");
  assert.deepEqual(game.revealed, ["_", "_", "_", "_"]);
  assert.equal(game.status, STATUS.PLAYING);
});

test("una letra correcta revela todas sus posiciones", () => {
  const game = new Hangman("CASA");
  game.guess("a");
  assert.deepEqual(game.revealed, ["_", "A", "_", "A"]);
  assert.equal(game.fails, 0);
  assert.equal(game.message, null);
});

test("una letra incorrecta suma un fallo y muestra el mensaje", () => {
  const game = new Hangman("CASA");
  game.guess("z");
  assert.equal(game.fails, 1);
  assert.equal(game.message, "La letra Z no esta en la palabra");
});

test("repetir una letra no suma fallos y avisa que ya se usó", () => {
  const game = new Hangman("CASA");
  game.guess("z");
  game.guess("z");
  assert.equal(game.fails, 1);
  assert.equal(game.message, "La letra 'Z' ya fue utilizada");
});

test("repetir una letra correcta tampoco suma fallos", () => {
  const game = new Hangman("CASA");
  game.guess("a");
  game.guess("a");
  assert.equal(game.fails, 0);
  assert.equal(game.message, "La letra 'A' ya fue utilizada");
});

test("una entrada que no es letra no cuenta como intento", () => {
  const game = new Hangman("CASA");
  game.guess("1");
  assert.equal(game.fails, 0);
  assert.deepEqual(game.used, []);
  assert.equal(game.message, "Ingrese una letra");
});

test("escribir Ñ acierta la N de la palabra", () => {
  const game = new Hangman("NINO");
  game.guess("ñ");
  assert.deepEqual(game.revealed, ["N", "_", "N", "_"]);
});

test("adivinar todas las letras gana la partida", () => {
  const game = new Hangman("CASA");
  game.guess("c");
  game.guess("s");
  game.guess("a");
  assert.equal(game.status, STATUS.WON);
});

test("con MAX_FAILS fallos la partida se pierde", () => {
  const game = new Hangman("CASA");
  const wrong = ["z", "x", "q", "w", "k", "j", "y"];
  assert.equal(wrong.length, MAX_FAILS);
  wrong.forEach((letter) => game.guess(letter));
  assert.equal(game.fails, MAX_FAILS);
  assert.equal(game.status, STATUS.LOST);
});

test("después de terminar la partida ya no se aceptan letras", () => {
  const game = new Hangman("A");
  game.guess("a");
  assert.equal(game.status, STATUS.WON);
  game.guess("z");
  assert.equal(game.fails, 0);
});

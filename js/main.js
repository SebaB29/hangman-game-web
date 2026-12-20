import { MAX_NAME_LENGTH } from "./constants.js";
import { Hangman, pickWord, STATUS } from "./game.js";
import { PALABRAS } from "./words.js";
import { Renderer } from "./renderer.js";
import { getBestRecord, getLocalRecords, saveLocalRecord } from "./scores.js";

const $ = (id) => document.getElementById(id);

const OVERLAYS = ["menu", "scores", "won", "lost"];

// Punto de entrada: pantallas, partida y entrada del usuario.
// Pantallas: "menu" | "scores" | "playing" | "won" | "lost"
// Una partida (racha) es una sucesión de palabras que se ganan seguidas. Termina al perder una.
export function startApp(canvas) {
  const renderer = new Renderer(canvas);
  let screen = "menu";
  let hangman = null;
  let streak = 0;

  // Muestra solo el overlay indicado. Con null, oculta todos (partida en curso).
  function showOverlay(id) {
    for (const o of OVERLAYS) $(o).classList.toggle("hidden", o !== id);
  }

  function renderList(ol, rows) {
    ol.replaceChildren(
      ...rows.map(({ player, points }) => {
        const li = document.createElement("li");
        const name = document.createElement("span");
        const pts = document.createElement("span");
        name.textContent = player;
        pts.textContent = `${points} ${points === 1 ? "palabra" : "palabras"}`;
        pts.className = "pts";
        li.append(name, pts);
        return li;
      })
    );
  }

  function renderRanking() {
    const best = getBestRecord();
    $("best-score").textContent = best ? `${best.points} (${best.player})` : "0";
    $("menu-best").textContent = best ? best.points : "0";
    renderList($("local-list"), getLocalRecords());
  }

  function renderScores() {
    const records = getLocalRecords();
    renderList($("scores-list"), records);
    $("scores-empty").classList.toggle("hidden", records.length > 0);
  }

  function showMenu() {
    screen = "menu";
    hangman = null;
    renderRanking();
    renderer.draw(null);
    showOverlay("menu");
  }

  function showScores() {
    screen = "scores";
    renderScores();
    showOverlay("scores");
  }

  function startRun() {
    streak = 0;
    nextWord();
  }

  function nextWord() {
    hangman = new Hangman(pickWord(PALABRAS));
    screen = "playing";
    showOverlay(null);
    renderer.draw(hangman, streak);
  }

  // Revisa si la palabra terminó (ganada o perdida) y muestra la pantalla correspondiente.
  function checkEnd() {
    if (hangman.status === STATUS.WON) {
      streak += 1;
      renderer.draw(hangman, streak);
      screen = "won";
      $("won-streak").textContent = streak;
      showOverlay("won");
      $("next").focus();
    } else if (hangman.status === STATUS.LOST) {
      renderer.draw(hangman, streak);
      screen = "lost";
      $("lost-word").textContent = hangman.word;
      $("lost-streak").textContent = streak;
      $("name-form").classList.remove("hidden");
      $("save-status").textContent = "";
      $("player-name").value = "";
      showOverlay("lost");
      $("player-name").focus();
    }
  }

  $("name-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("player-name").value.trim();

    if (name.length < 1 || name.length > MAX_NAME_LENGTH) {
      $("save-status").textContent = `El nombre debe tener entre 1 y ${MAX_NAME_LENGTH} caracteres.`;
      return;
    }

    const saved = saveLocalRecord(name, streak);
    $("name-form").classList.add("hidden");
    $("save-status").textContent = saved
      ? "Racha guardada."
      : "No se pudo guardar en este navegador (almacenamiento bloqueado).";
    renderRanking();
  });

  $("play").addEventListener("click", startRun);
  $("show-scores").addEventListener("click", showScores);
  $("back-menu").addEventListener("click", showMenu);
  $("next").addEventListener("click", nextWord);
  $("restart").addEventListener("click", startRun);
  $("won-menu").addEventListener("click", showMenu);
  $("to-menu").addEventListener("click", showMenu);

  window.addEventListener("keydown", (event) => {
    if (event.target.tagName === "INPUT") return;

    if (screen === "scores") {
      if (event.key === "Escape") showMenu();
      return;
    }
    if (screen !== "playing") {
      if (event.key === "Escape" && (screen === "won" || screen === "lost")) showMenu();
      return;
    }

    // Esc abandona la racha sin guardar.
    if (event.key === "Escape") {
      showMenu();
      return;
    }

    // Cualquier letra (incluida la Ñ) se procesa como intento.
    if (/^\p{L}$/u.test(event.key)) {
      hangman.guess(event.key);
      renderer.draw(hangman, streak);
      checkEnd();
    }
  });

  showMenu();
}

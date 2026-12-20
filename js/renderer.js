import { CANVAS_SIZE, MAX_FAILS } from "./constants.js";

const THEME = {
  bgTop: "#090d18",
  bgBottom: "#04060b",
  grid: "rgba(57, 255, 20, 0.045)",
  gallows: "#94a3b8",
  rope: "#fb8500",
  bodySafe: "#39ff14",
  bodyWarn: "#ffd700",
  bodyDanger: "#ff3b5c",
  text: "#f8fafc",
  muted: "#94a3b8",
  hit: "#39ff14",
  miss: "#ff3b5c",
  gold: "#ffd700",
  slot: "rgba(148, 163, 184, 0.45)",
};

export class Renderer {
  constructor(canvas) {
    this.ctx = canvas.getContext("2d");
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
  }

  draw(hangman, streak = 0) {
    const { ctx } = this;
    this._drawBackground();

    const state = hangman ?? { word: "", revealed: [], used: [], fails: 0, message: null };

    if (hangman) {
      this._drawHUD(streak, state.fails);
      this._drawWordSlots(state.revealed);
      if (state.message) {
        this._text(state.message, CANVAS_SIZE / 2, 134, {
          size: 13,
          colour: state.message.includes("no esta") ? THEME.miss : THEME.gold,
          bold: true,
        });
      }
      this._drawUsedLetters(state.used, state.word);
    } else {
      // En el menú mostramos solo la horca iluminada y un ambiente limpio
      this._drawGallows(0);
    }

    if (hangman) {
      this._drawGallows(state.fails);
      this._drawBody(state.fails);
    }
  }

  _drawBackground() {
    const { ctx } = this;
    const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_SIZE);
    grad.addColorStop(0, THEME.bgTop);
    grad.addColorStop(1, THEME.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Grilla sutil arcade
    ctx.strokeStyle = THEME.grid;
    ctx.lineWidth = 1;
    for (let i = 25; i < CANVAS_SIZE; i += 25) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, CANVAS_SIZE);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(CANVAS_SIZE, i);
      ctx.stroke();
    }
  }

  _drawHUD(streak, fails) {
    const { ctx } = this;
    // Racha a la izquierda
    this._text(`RACHA: ${streak}`, 22, 24, {
      size: 13,
      align: "left",
      colour: THEME.gold,
      bold: true,
    });

    // Barra de intentos a la derecha
    const remaining = Math.max(0, MAX_FAILS - fails);
    const startX = CANVAS_SIZE - 22 - MAX_FAILS * 14;
    this._text("VIDAS", startX - 10, 24, {
      size: 11,
      align: "right",
      colour: THEME.muted,
      bold: true,
    });

    for (let i = 0; i < MAX_FAILS; i++) {
      const x = startX + i * 14;
      const alive = i < remaining;
      ctx.fillStyle = alive
        ? remaining <= 2
          ? THEME.bodyDanger
          : remaining <= 4
            ? THEME.bodyWarn
            : THEME.bodySafe
        : "rgba(148, 163, 184, 0.16)";
      ctx.fillRect(x, 18, 10, 12);
    }
  }

  _drawWordSlots(revealed) {
    if (!revealed || revealed.length === 0) return;

    const { ctx } = this;
    const count = revealed.length;
    const paddingX = 28;
    const availableW = CANVAS_SIZE - paddingX * 2;
    const gap = count > 12 ? 4 : 7;
    const slotW = Math.min(34, (availableW - gap * (count - 1)) / count);
    const totalW = count * slotW + (count - 1) * gap;
    const startX = (CANVAS_SIZE - totalW) / 2;
    const baseY = 96;
    const fontSize = Math.max(12, Math.min(24, Math.floor(slotW * 0.85)));

    revealed.forEach((char, i) => {
      const x = startX + i * (slotW + gap);
      const isHidden = char === "_";

      // Base luminosa del casillero
      ctx.strokeStyle = isHidden ? THEME.slot : THEME.hit;
      ctx.lineWidth = isHidden ? 2 : 2.5;
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.lineTo(x + slotW, baseY);
      ctx.stroke();

      if (!isHidden) {
        ctx.save();
        ctx.shadowColor = THEME.hit;
        ctx.shadowBlur = 8;
        this._text(char, x + slotW / 2, baseY - 14, {
          size: fontSize,
          colour: THEME.text,
          bold: true,
        });
        ctx.restore();
      }
    });
  }

  _drawGallows(fails) {
    const { ctx } = this;
    ctx.save();
    ctx.strokeStyle = THEME.gallows;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Base
    ctx.beginPath();
    ctx.moveTo(155, 358);
    ctx.lineTo(355, 358);
    ctx.stroke();

    // Poste vertical
    ctx.beginPath();
    ctx.moveTo(310, 358);
    ctx.lineTo(310, 178);
    ctx.stroke();

    // Travesaño superior
    ctx.beginPath();
    ctx.moveTo(310, 178);
    ctx.lineTo(228, 178);
    ctx.stroke();

    // Soporte diagonal
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(310, 212);
    ctx.lineTo(276, 178);
    ctx.stroke();

    // Soga
    ctx.strokeStyle = fails >= MAX_FAILS ? THEME.bodyDanger : THEME.rope;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(228, 178);
    ctx.lineTo(228, 210);
    ctx.stroke();
    ctx.restore();
  }

  _drawBody(fails) {
    if (fails <= 0) return;

    const { ctx } = this;
    const color =
      fails >= MAX_FAILS
        ? THEME.bodyDanger
        : fails >= 5
          ? THEME.bodyWarn
          : THEME.bodySafe;

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;

    // 1: Cabeza
    if (fails >= 1) {
      ctx.beginPath();
      ctx.arc(228, 228, 18, 0, Math.PI * 2);
      ctx.stroke();
    }
    // 2: Torso
    if (fails >= 2) {
      ctx.beginPath();
      ctx.moveTo(228, 246);
      ctx.lineTo(228, 298);
      ctx.stroke();
    }
    // 3: Brazo derecho
    if (fails >= 3) {
      ctx.beginPath();
      ctx.moveTo(228, 258);
      ctx.lineTo(256, 282);
      ctx.stroke();
    }
    // 4: Brazo izquierdo
    if (fails >= 4) {
      ctx.beginPath();
      ctx.moveTo(228, 258);
      ctx.lineTo(200, 282);
      ctx.stroke();
    }
    // 5: Pierna derecha
    if (fails >= 5) {
      ctx.beginPath();
      ctx.moveTo(228, 298);
      ctx.lineTo(252, 336);
      ctx.stroke();
    }
    // 6: Pierna izquierda
    if (fails >= 6) {
      ctx.beginPath();
      ctx.moveTo(228, 298);
      ctx.lineTo(204, 336);
      ctx.stroke();
    }
    // 7: Final (ojos X X + nudo)
    if (fails >= 7) {
      ctx.lineWidth = 2.5;
      // Ojo izquierdo
      ctx.beginPath();
      ctx.moveTo(219, 222);
      ctx.lineTo(225, 228);
      ctx.moveTo(225, 222);
      ctx.lineTo(219, 228);
      // Ojo derecho
      ctx.moveTo(231, 222);
      ctx.lineTo(237, 228);
      ctx.moveTo(237, 222);
      ctx.lineTo(231, 228);
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawUsedLetters(used, word = "") {
    const { ctx } = this;
    const panelY = CANVAS_SIZE - 102;

    // Separador sutil
    ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(30, panelY - 12);
    ctx.lineTo(CANVAS_SIZE - 30, panelY - 12);
    ctx.stroke();

    this._text("LETRAS USADAS", CANVAS_SIZE / 2, panelY, {
      size: 11,
      colour: THEME.muted,
      bold: true,
    });

    if (!used.length) {
      this._text("—", CANVAS_SIZE / 2, panelY + 26, { size: 13, colour: THEME.muted });
      return;
    }

    const perRow = 12;
    const chipW = 30;
    const chipH = 24;
    const gap = 6;

    for (let row = 0; row * perRow < used.length; row++) {
      const slice = used.slice(row * perRow, row * perRow + perRow);
      const totalW = slice.length * chipW + (slice.length - 1) * gap;
      const startX = (CANVAS_SIZE - totalW) / 2;
      const y = panelY + 16 + row * (chipH + 6);

      slice.forEach((letter, i) => {
        const hit = word.includes(letter);
        const x = startX + i * (chipW + gap);
        ctx.fillStyle = hit ? "rgba(57, 255, 20, 0.14)" : "rgba(255, 59, 92, 0.14)";
        ctx.strokeStyle = hit ? "rgba(57, 255, 20, 0.55)" : "rgba(255, 59, 92, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(x, y, chipW, chipH, 6);
        ctx.fill();
        ctx.stroke();

        this._text(letter, x + chipW / 2, y + chipH / 2 + 1, {
          size: 12,
          colour: hit ? THEME.hit : THEME.miss,
          bold: true,
        });
      });
    }
  }

  _text(text, x, y, { size = 12, colour = THEME.text, align = "center", bold = false } = {}) {
    const { ctx } = this;
    ctx.font = `${bold ? "bold " : ""}${size}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillStyle = colour;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  }
}

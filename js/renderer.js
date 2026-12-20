import { CANVAS_SIZE, COLOURS } from "./constants.js";

// Partes del cuerpo en el orden en que aparecen con cada fallo (PARTES_PERSONA del original).
// La primera es la cabeza (óvalo); las demás son líneas.
const BODY_PARTS = [
  { oval: true, x1: 240, y1: 200, x2: 260, y2: 220 }, // CABEZA
  { x1: 250, y1: 220, x2: 250, y2: 260 }, // CUERPO
  { x1: 250, y1: 220, x2: 270, y2: 240 }, // BRAZO_DERECHO
  { x1: 250, y1: 220, x2: 230, y2: 240 }, // BRAZO_IZQUIERDO
  { x1: 250, y1: 260, x2: 270, y2: 290 }, // PIERNA_DERECHA
  { x1: 250, y1: 260, x2: 230, y2: 290 }, // PIERNA_IZQUIERDA
  { x1: 240, y1: 220, x2: 260, y2: 220 }, // AHORCADO (última parte, como en el original)
];

// Dibuja la partida en un <canvas>. Replica la disposición de graphics/inter_grafica.py.
// Los menús y las pantallas de fin son HTML (ver index.html).
export class Renderer {
  constructor(canvas) {
    this.ctx = canvas.getContext("2d");
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
  }

  // hangman puede ser null (menú): se dibuja solo la horca.
  draw(hangman, streak = 0) {
    const { ctx } = this;
    ctx.fillStyle = COLOURS.background;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    const state = hangman ?? { revealed: [], used: [], fails: 0, message: null };

    this._text(state.revealed.join(" "), CANVAS_SIZE / 2, 40, { size: 20, bold: true });
    if (state.message) {
      this._text(state.message, CANVAS_SIZE / 2, 80, { colour: COLOURS.message });
    }
    if (hangman) this._text(`Racha: ${streak}`, 20, 20, { size: 13, align: "left", colour: COLOURS.muted });

    this._drawUsedLetters(state.used);
    this._drawGallows();
    this._drawBody(state.fails);
  }

  _drawUsedLetters(used) {
    this._text("LETRAS USADAS", CANVAS_SIZE / 2, CANVAS_SIZE - 80);
    // Se parten en líneas de 14 letras para que entren en el canvas.
    for (let line = 0; line * 14 < used.length; line++) {
      const letters = used.slice(line * 14, line * 14 + 14).join(", ");
      this._text(letters, CANVAS_SIZE / 2, CANVAS_SIZE - 56 + line * 18, { size: 13 });
    }
  }

  _drawGallows() {
    const { ctx } = this;
    ctx.strokeStyle = COLOURS.body;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(250, 200);
    ctx.lineTo(290, 200);
    ctx.lineTo(290, 320);
    ctx.stroke();
  }

  _drawBody(fails) {
    const { ctx } = this;
    ctx.strokeStyle = COLOURS.body;
    ctx.fillStyle = COLOURS.body;
    ctx.lineWidth = 2;
    BODY_PARTS.slice(0, fails).forEach((part) => {
      if (part.oval) {
        ctx.beginPath();
        ctx.ellipse(
          (part.x1 + part.x2) / 2,
          (part.y1 + part.y2) / 2,
          (part.x2 - part.x1) / 2,
          (part.y2 - part.y1) / 2,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(part.x1, part.y1);
        ctx.lineTo(part.x2, part.y2);
        ctx.stroke();
      }
    });
  }

  _text(text, x, y, { size = 12, colour = COLOURS.text, align = "center", bold = false } = {}) {
    const { ctx } = this;
    ctx.font = `${bold ? "bold " : ""}${size}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillStyle = colour;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  }
}

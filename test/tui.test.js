import { PassThrough } from "node:stream";
import { describe, expect, it } from "vitest";
import { runTui } from "../src/tui.js";

function runConversation(lines) {
  const input = new PassThrough();
  const output = new PassThrough();

  let received = "";
  output.on("data", (chunk) => {
    received += chunk.toString();
  });

  const done = runTui(input, output);

  for (const line of lines) {
    input.write(`${line}\n`);
  }
  input.end();

  return done.then(() => received);
}

describe("runTui", () => {
  it("reproduces the exact conversation from the UX mock", async () => {
    const transcript = await runConversation([
      "Rodrigo Custodio",
      "12345 5",
      "12345 -5",
      "12345 -5",
      "456 29",
      "bye",
    ]);

    expect(transcript).toBe(
      [
        "Por favor ingrese su nombre.",
        "Hola Rodrigo Custodio! Que deseas modificar en tu carrito?",
        "Tu carrito es:",
        "   - 12345 con 5 unidades",
        "Que más deseas hacer?",
        "Tu carrito está vacío, que más deseas hacer?",
        "Oops parece que no tienes el producto 12345 agregado a tu carrito. Que más deseas hacer?",
        "Tu carrito es:",
        "   - 456 con 29 unidades",
        "Que más deseas hacer?",
        "Adiós fue un gusto atenderte!",
        "",
      ].join("\n"),
    );
  });

  it("asks the user to re-enter the command on invalid input", async () => {
    const transcript = await runConversation(["Rodrigo", "not-a-valid-command", "bye"]);

    expect(transcript).toContain('Formato inválido. Usa "<id> <cantidad>".');
  });

  it("tracks multiple products across the same session", async () => {
    const transcript = await runConversation(["Ana", "1 2", "2 3", "bye"]);

    expect(transcript).toContain("   - 1 con 2 unidades");
    expect(transcript).toContain("   - 2 con 3 unidades");
  });
});

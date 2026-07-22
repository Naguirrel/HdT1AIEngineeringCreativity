import readline from "node:readline";
import { Cart } from "./cart.js";
import { parseCommand } from "./cli.js";

function formatCartLines(cart) {
  return cart
    .getProducts()
    .map((product) => `   - ${product.id} con ${product.qty} unidades`)
    .join("\n");
}

function cartStatusMessage(cart) {
  if (cart.isEmpty()) {
    return "Tu carrito está vacío, que más deseas hacer?";
  }
  return `Tu carrito es:\n${formatCartLines(cart)}\nQue más deseas hacer?`;
}

export function runTui(input, output) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input, output, terminal: false });
    const cart = new Cart();
    let name = null;

    const print = (message) => output.write(`${message}\n`);

    print("Por favor ingrese su nombre.");

    rl.on("line", (line) => {
      if (name === null) {
        name = line.trim();
        print(`Hola ${name}! Que deseas modificar en tu carrito?`);
        return;
      }

      const command = parseCommand(line);

      if (command.type === "bye") {
        print("Adiós fue un gusto atenderte!");
        rl.close();
        return;
      }

      if (command.type === "invalid") {
        print('Formato inválido. Usa "<id> <cantidad>".');
        return;
      }

      const result = cart.addProduct(command.id, command.qty);

      if (!result.ok) {
        print(
          `Oops parece que no tienes el producto ${command.id} agregado a tu carrito. Que más deseas hacer?`,
        );
        return;
      }

      print(cartStatusMessage(cart));
    });

    rl.on("close", resolve);
  });
}

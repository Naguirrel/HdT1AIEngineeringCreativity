export function parseCommand(line) {
  const trimmed = line.trim();

  if (trimmed.toLowerCase() === "bye") {
    return { type: "bye" };
  }

  const parts = trimmed.split(/\s+/);

  if (parts.length !== 2) {
    return { type: "invalid", raw: line };
  }

  const [id, qtyRaw] = parts;
  const qty = Number(qtyRaw);

  if (!id || !Number.isInteger(qty) || qty === 0) {
    return { type: "invalid", raw: line };
  }

  return { type: "update", id, qty };
}

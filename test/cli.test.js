import { describe, expect, it } from "vitest";
import { parseCommand } from "../src/cli.js";

describe("parseCommand", () => {
  it("parses an update command with a positive quantity", () => {
    expect(parseCommand("12345 5")).toEqual({ type: "update", id: "12345", qty: 5 });
  });

  it("parses an update command with a negative quantity", () => {
    expect(parseCommand("12345 -5")).toEqual({ type: "update", id: "12345", qty: -5 });
  });

  it("trims surrounding whitespace", () => {
    expect(parseCommand("  456 29  ")).toEqual({ type: "update", id: "456", qty: 29 });
  });

  it("parses the bye command case-insensitively", () => {
    expect(parseCommand("bye")).toEqual({ type: "bye" });
    expect(parseCommand("BYE")).toEqual({ type: "bye" });
  });

  it("marks a command without a quantity as invalid", () => {
    expect(parseCommand("12345")).toEqual({ type: "invalid", raw: "12345" });
  });

  it("marks a non-numeric quantity as invalid", () => {
    expect(parseCommand("12345 abc")).toEqual({ type: "invalid", raw: "12345 abc" });
  });

  it("marks a zero quantity as invalid", () => {
    expect(parseCommand("12345 0")).toEqual({ type: "invalid", raw: "12345 0" });
  });

  it("marks a command with too many parts as invalid", () => {
    expect(parseCommand("12345 5 extra")).toEqual({ type: "invalid", raw: "12345 5 extra" });
  });
});

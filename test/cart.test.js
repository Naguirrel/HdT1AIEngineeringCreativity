import { describe, expect, it } from "vitest";
import { Cart } from "../src/cart.js";

describe("Cart", () => {
  it("adds a new product to an empty cart", () => {
    const cart = new Cart();

    const result = cart.addProduct("1234", 5);

    expect(result).toEqual({ ok: true, id: "1234", qty: 5 });
    expect(cart.getProducts()).toEqual([{ id: "1234", qty: 5 }]);
  });

  it("increases the quantity of an existing product", () => {
    const cart = new Cart();
    cart.addProduct("1234", 5);

    const result = cart.addProduct("1234", 3);

    expect(result).toEqual({ ok: true, id: "1234", qty: 8 });
    expect(cart.getProducts()).toEqual([{ id: "1234", qty: 8 }]);
  });

  it("decreases the quantity of an existing product", () => {
    const cart = new Cart();
    cart.addProduct("1234", 5);

    const result = cart.addProduct("1234", -2);

    expect(result).toEqual({ ok: true, id: "1234", qty: 3 });
    expect(cart.getProducts()).toEqual([{ id: "1234", qty: 3 }]);
  });

  it("removes the product once its quantity reaches zero", () => {
    const cart = new Cart();
    cart.addProduct("1234", 5);

    const result = cart.addProduct("1234", -5);

    expect(result).toEqual({ ok: true, id: "1234", qty: 0 });
    expect(cart.isEmpty()).toBe(true);
    expect(cart.getProducts()).toEqual([]);
  });

  it("removes the product if the subtraction overshoots below zero", () => {
    const cart = new Cart();
    cart.addProduct("1234", 5);

    const result = cart.addProduct("1234", -9);

    expect(result).toEqual({ ok: true, id: "1234", qty: 0 });
    expect(cart.isEmpty()).toBe(true);
  });

  it("fails to remove a product that was never added", () => {
    const cart = new Cart();

    const result = cart.addProduct("12345", -5);

    expect(result).toEqual({ ok: false, reason: "NOT_IN_CART", id: "12345" });
    expect(cart.isEmpty()).toBe(true);
  });

  it("fails to remove a product that was already removed from the cart", () => {
    const cart = new Cart();
    cart.addProduct("1234", 5);
    cart.addProduct("1234", -5);

    const result = cart.addProduct("1234", -5);

    expect(result).toEqual({ ok: false, reason: "NOT_IN_CART", id: "1234" });
  });

  it("keeps multiple products independently", () => {
    const cart = new Cart();
    cart.addProduct("1234", 5);
    cart.addProduct("456", 29);

    expect(cart.getProducts()).toEqual([
      { id: "1234", qty: 5 },
      { id: "456", qty: 29 },
    ]);
    expect(cart.isEmpty()).toBe(false);
  });

  it("removeProduct is a convenience wrapper that always subtracts", () => {
    const cart = new Cart();
    cart.addProduct("1234", 5);

    const result = cart.removeProduct("1234", 2);

    expect(result).toEqual({ ok: true, id: "1234", qty: 3 });
  });

  it("isEmpty returns true for a brand new cart", () => {
    const cart = new Cart();

    expect(cart.isEmpty()).toBe(true);
  });
});

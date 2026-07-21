export class Cart {
  #products = new Map();

  addProduct(id, qty) {
    const currentQty = this.#products.get(id) ?? 0;

    if (currentQty === 0 && qty < 0) {
      return { ok: false, reason: "NOT_IN_CART", id };
    }

    const newQty = currentQty + qty;

    if (newQty <= 0) {
      this.#products.delete(id);
    } else {
      this.#products.set(id, newQty);
    }

    return { ok: true, id, qty: Math.max(newQty, 0) };
  }

  removeProduct(id, qty) {
    return this.addProduct(id, -Math.abs(qty));
  }

  getProducts() {
    return Array.from(this.#products, ([id, qty]) => ({ id, qty }));
  }

  isEmpty() {
    return this.#products.size === 0;
  }
}

import type { Product } from "../models/Product";

export class InventoryService {
  // Registered products list
  private items: Product[] = [];

  // Stock quantities by product id
  private stock = new Map<number, number>();

  // Register a product once
  add(product: Product): void {
    if (!this.items.find(p => p.id === product.id)) {
      this.items.push(product);
    }
  }

  // Set absolute stock (>= 0)
  setStock(productId: number, quantity: number): void {
    if (!this.findById(productId)) {
      throw new Error(`Product ${productId} is not registered in inventory.`);
    }
    if (quantity < 0) throw new Error("Quantity cannot be negative.");
    this.stock.set(productId, quantity);
  }

  // Increase stock (> 0)
  increase(productId: number, delta: number): void {
    if (delta <= 0) throw new Error("Increase delta must be > 0.");
    const current = this.getStock(productId);
    this.stock.set(productId, current + delta);
  }

  // Decrease stock (> 0) and not below zero
  decrease(productId: number, delta: number): void {
    if (delta <= 0) throw new Error("Decrease delta must be > 0.");
    const current = this.getStock(productId);
    if (delta > current) {
      throw new Error(
        `Insufficient stock for product ${productId}. Have ${current}, need ${delta}.`
      );
    }
    this.stock.set(productId, current - delta);
  }

  // Read current stock (0 if unset)
  getStock(productId: number): number {
    return this.stock.get(productId) ?? 0;
  }

  // Helpers
  findById(id: number): Product | undefined {
    return this.items.find(p => p.id === id);
  }

  listAll(): ReadonlyArray<Product> {
    return this.items;
  }


    // 🔍 Find a product by name
  findByName(name: string): Product | undefined {
    return this.items.find(p => p.name === name);
  }

  // 🖨️ Print all products and their stock
  print(): void {
    console.log("📦 Inventory contains:");
    for (const product of this.items) {
      const qty = this.getStock(product.id);
      console.log(`- ${product.name} [ID: ${product.id}] | Stock: ${qty}`);
    }
  }

}

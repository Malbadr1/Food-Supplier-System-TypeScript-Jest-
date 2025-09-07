import type { ISupplier } from "./interfaces/ISupplier.js";
import type { Product } from "./Product.js";

export class Supplier implements ISupplier {
  id: number;
  name: string;
  location: string;
  contactNumber: string;
  products: Product[];  // ← new

  constructor(id: number, name: string, location: string, contactNumber: string) {
    this.id = id;
    this.name = name;
    this.location = location;
    this.contactNumber = contactNumber;
    this.products = []; // ← start empty
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  listProducts(): void {
    console.log(`\nProducts of ${this.name}:`);
    if (this.products.length === 0) {
      console.log("(none)");
      return;
    }
    this.products.forEach(p =>
      console.log(`- ${p.name} (€${p.price}) [${p.category}]`)
    );
  }
}

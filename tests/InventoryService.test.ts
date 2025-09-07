import { InventoryService } from "../src/services/InventoryService";
import { Product } from "../src/models/Product";
import { ProductCategory } from "../src/enums/ProductCategory";

describe("InventoryService", () => {
  it("✅ add, set stock, increase/decrease", () => {
    const inv = new InventoryService();
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    const milk  = new Product(2, "Milk", 1.2, ProductCategory.Dairy);

    inv.add(apple);
    inv.add(milk);

    inv.setStock(apple.id, 50);
    inv.setStock(milk.id, 30);

    inv.increase(apple.id, 10);   // -> 60
    inv.decrease(milk.id, 5);     // -> 25

    console.log(
      "Apple stock:".padEnd(16), inv.getStock(apple.id),
      "\tMilk stock:".padEnd(16), inv.getStock(milk.id)
    );

    expect(inv.getStock(apple.id)).toBe(60);
    expect(inv.getStock(milk.id)).toBe(25);
  });

  it("❌ decrease more than available stock → throws", () => {
    const inv = new InventoryService();
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    inv.add(apple);
    inv.setStock(apple.id, 5);

    expect(() => inv.decrease(apple.id, 10)).toThrow();
  });

  it("❌ set negative stock → throws", () => {
    const inv = new InventoryService();
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    inv.add(apple);

    expect(() => inv.setStock(apple.id, -1)).toThrow();
  });
});

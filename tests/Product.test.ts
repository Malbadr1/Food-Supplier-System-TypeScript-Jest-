import { Product } from "../src/models/Product";
import { ProductCategory } from "../src/enums/ProductCategory";

describe("Product Model", () => {
  test("✅ should create a product with correct properties", () => {
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);

    // neat console output (optional)
    console.log("Expected ID:".padEnd(20), 1, "\tActual ID:".padEnd(20), apple.id);
    console.log("Expected Name:".padEnd(20), "Apple", "\tActual Name:".padEnd(20), apple.name);
    console.log("Expected Price:".padEnd(20), 0.5, "\tActual Price:".padEnd(20), apple.price);
    console.log("Expected Category:".padEnd(20), "Fruit", "\tActual Category:".padEnd(20), apple.category);
    console.log("Type of Price:".padEnd(20), typeof apple.price);

    expect(apple.id).toBe(1);
    expect(apple.name).toBe("Apple");
    expect(apple.price).toBe(0.5);
    expect(apple.category).toBe(ProductCategory.Fruit);
    expect(typeof apple.price).toBe("number");
    expect(apple.name).not.toBe("Banana");
  });

  // ---- “expected fail” ----
  it("❌ Wrong ID (Expected fail)", () => {
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    expect(apple.id).toBe(99); // deliberate fail
  });

  it("❌ Wrong Name (Expected fail)", () => {
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    expect(apple.name).toBe("Banana"); // deliberate fail
  });

  it.failing("❌ Wrong Price (Expected fail)", () => {
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    expect(apple.price).toBe(10); // deliberate fail
  });

  test.failing("❌ Wrong Category (Expected fail)", () => {
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    expect(apple.category).toBe(ProductCategory.Dairy); // deliberate fail
  });
});

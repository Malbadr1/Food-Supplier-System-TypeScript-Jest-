import { Supplier } from "../src/models/Supplier";
import { Product } from "../src/models/Product";
import { ProductCategory } from "../src/enums/ProductCategory";

describe("Supplier Model", () => {
  test("✅ should create supplier and hold products", () => {
    // Create some products
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    const milk  = new Product(2, "Milk", 1.2, ProductCategory.Dairy);

    // Create a supplier
    const s = new Supplier(1, "FreshFarms Austria", "Vienna", "+43 660 1234567");

    // Add products to supplier
    s.addProduct(apple);
    s.addProduct(milk);

    // Pretty console log
    console.log("Supplier:", s.name, "| city:", s.location, "| products:", s.products.length);

    // ✅ Jest assertions
    expect(s.id).toBe(1); // supplier id must be 1
    expect(s.name).toBe("FreshFarms Austria"); // supplier name must match
    expect(s.products.length).toBe(2); // supplier should have 2 products
    expect(s.products[0].name).toBe("Apple"); // first product must be Apple
  });

  // ❌ Failing test: wrong supplier name
  test.failing("❌ wrong supplier name (expected fail)", () => {
    const s = new Supplier(2, "FreshFarms Austria", "Vienna", "+43 660 1234567");
    expect(s.name).toBe("Another Name"); // deliberately wrong
  });

  // ❌ Failing test: wrong product count
  test.failing("❌ wrong product count (expected fail)", () => {
    const s = new Supplier(3, "GreenLand Foods", "Graz", "+43 664 9876543");
    expect(s.products.length).toBe(99); // deliberately wrong
  });
});

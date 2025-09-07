import { Product } from "../src/models/Product";
import { ProductCategory } from "../src/enums/ProductCategory";
import { InventoryService } from "../src/services/InventoryService";

// 🔧 Setup
let inventory: InventoryService;
let products: Product[];

beforeAll(() => {
  // ✅ beforeAll runs ONCE before all tests
  inventory = new InventoryService();
  products = [
    new Product(1, "Apple", 0.5, ProductCategory.Fruit),
    new Product(2, "Milk", 1.5, ProductCategory.Dairy),
    new Product(3, "Banana", 0.8, ProductCategory.Fruit),
    new Product(4, "Steak", 12, ProductCategory.Meat),
  ];
});

beforeEach(() => {
  // ✅ Runs before each test: reset inventory
  inventory = new InventoryService();
  for (const p of products) {
    inventory.add(p);
    inventory.setStock(p.id, 10);
  }
});

afterAll(() => {
  // ✅ Clean up after all tests (optional)
  console.log("🧪 All tests completed.");
});

describe("🧪 Product Creation & Properties", () => {
  test("should create a product with correct properties", () => {
    const apple = products[0];
    expect(apple.id).toBe(1);
    expect(apple.name).toBe("Apple");
    expect(apple.price).toBeGreaterThan(0);
    expect(apple.category).toBe(ProductCategory.Fruit);
    expect(typeof apple.price).toBe("number");
    expect(apple.name).not.toBe("Banana");
  });
});

describe("📦 Inventory Operations", () => {
  it("should increase and decrease stock correctly", () => {
    inventory.increase(1, 5);
    expect(inventory.getStock(1)).toBe(15);

    inventory.decrease(1, 3);
    expect(inventory.getStock(1)).toBe(12);
  });

  it("should throw error when decreasing more than stock", () => {
    expect(() => inventory.decrease(1, 100)).toThrow("Insufficient stock");
  });

  it("should throw error if adding negative stock", () => {
    expect(() => inventory.increase(1, -1)).toThrow("Increase delta must be > 0.");
  });

  it("should throw error for unknown product", () => {
    expect(() => inventory.setStock(999, 5)).toThrow("Product 999 is not registered");
  });

  it("should find product by name", () => {
    const found = inventory.findByName("Milk");
    expect(found).toBeDefined();
    expect(found?.category).toBe(ProductCategory.Dairy);
  });

  it("should list all products", () => {
    const list = inventory.listAll();
    expect(list.length).toBe(4);
    expect(list.map(p => p.name)).toContain("Apple");
  });

  it("should filter products below 1€", () => {
    const cheap = inventory.listAll().filter(p => p.price < 1);
    expect(cheap.length).toBeGreaterThan(0);
    for (const p of cheap) {
      expect(p.price).toBeLessThan(1);
    }
  });

  it("should use for loop to log all stock", () => {
    const all = inventory.listAll();
    for (const product of all) {
      const stock = inventory.getStock(product.id);
      console.log(`- ${product.name} | ID: ${product.id} | Stock: ${stock}`);
      expect(stock).toBe(10);
    }
  });

  it("should return 0 for unset stock", () => {
    const newProduct = new Product(99, "Eggs", 2, ProductCategory.Dairy);
    inventory.add(newProduct);
    expect(inventory.getStock(99)).toBe(0);
  });

  it("should match object structure using toEqual", () => {
    const apple = inventory.findById(1);
    expect(apple).toEqual({
      id: 1,
      name: "Apple",
      price: 0.5,
      category: ProductCategory.Fruit,
    });
  });
});


import { Order } from "../src/models/Order";
import { Supplier } from "../src/models/Supplier";
import { Product } from "../src/models/Product";
import { ProductCategory } from "../src/enums/ProductCategory";
import { OrderStatus } from "../src/enums/OrderStatus";

describe("Order Model", () => {
  test("✅ create order, calculate total, update status", () => {
    // Create products
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    const milk  = new Product(2, "Milk", 1.2, ProductCategory.Dairy);

    // Create supplier
    const s = new Supplier(1, "FreshFarms Austria", "Vienna", "+43 660 1234567");

    // Create order with 2 products
    const o = new Order(1, s, [apple, milk]);

    console.log("Order total:", o.total());

    // ✅ Assertions
    expect(o.total()).toBeCloseTo(1.7, 2); // total must be 1.7
    expect(o.status).toBe(OrderStatus.Pending); // default is Pending

    o.updateStatus(OrderStatus.Shipped);
    expect(o.status).toBe(OrderStatus.Shipped); // status must update
  });

  // ❌ Failing test: wrong total
  test.failing("❌ wrong total (expected fail)", () => {
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    const s     = new Supplier(1, "FreshFarms Austria", "Vienna", "+43 660 1234567");
    const o     = new Order(1, s, [apple]);

    expect(o.total()).toBe(999); // deliberately wrong
  });
});

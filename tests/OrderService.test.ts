import { OrderService } from "../src/services/OrderService";
import { Supplier } from "../src/models/Supplier";
import { Product } from "../src/models/Product";
import { ProductCategory } from "../src/enums/ProductCategory";
import { OrderStatus } from "../src/enums/OrderStatus";

describe("OrderService", () => {
  test("✅ create orders and update status", () => {
    const svc = new OrderService();

    // Create product & supplier
    const apple = new Product(1, "Apple", 0.5, ProductCategory.Fruit);
    const milk  = new Product(2, "Milk", 1.2, ProductCategory.Dairy);
    const s1    = new Supplier(1, "FreshFarms Austria", "Vienna", "+43 660 1234567");

    // Create 2 orders
    const o1 = svc.create(s1, [apple, milk]);
    const o2 = svc.create(s1, [apple]);

    // ✅ check orders
    expect(svc.list().length).toBe(2);
    expect(o1.total()).toBeCloseTo(1.7, 2);

    // Update order status
    const ok = svc.updateStatus(o1.id, OrderStatus.Delivered);
    expect(ok).toBe(true);
    expect(svc.list()[0].status).toBe(OrderStatus.Delivered);
  });

  // ❌ Failing test: updating a non-existing order
  test.failing("❌ update non-existing order (expected fail)", () => {
    const svc = new OrderService();
    const result = svc.updateStatus(999, OrderStatus.Cancelled);

    expect(result).toBe(true); // deliberately wrong, should be false
  });
});

import { Order } from "../models/Order";
import { OrderStatus } from "../enums/OrderStatus";
import type { Supplier } from "../models/Supplier";
import type { Product } from "../models/Product";

export class OrderService {
  private orders: Order[] = [];
  private nextId = 1;

  create(supplier: Supplier, items: Product[]): Order {
    const order = new Order(this.nextId++, supplier, items);
    this.orders.push(order);
    return order;
  }

  updateStatus(orderId: number, status: OrderStatus): boolean {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return false;
    order.updateStatus(status);
    return true;
  }

  list(): ReadonlyArray<Order> {
    return this.orders;
  }

  print(): void {
    console.log("\n=== Orders ===");
    if (this.orders.length === 0) {
      console.log("(none)");
      return;
    }
    this.orders.forEach(o => {
      console.log(
        `#${o.id} | ${o.supplier.name} | items: ${o.items.length} | ` +
        `total: €${o.total().toFixed(2)} | ${o.status} | ${o.createdAt.toISOString()}`
      );
    });
  }
}

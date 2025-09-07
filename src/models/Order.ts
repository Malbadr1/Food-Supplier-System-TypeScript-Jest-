import type { IOrder } from "./interfaces/IOrder";
import type { Product } from "./Product";
import type { Supplier } from "./Supplier";
import { OrderStatus } from "../enums/OrderStatus";

export class Order implements IOrder {
  id: number;
  supplier: Supplier;
  items: Product[];
  status: OrderStatus;
  createdAt: Date;

  constructor(id: number, supplier: Supplier, items: Product[]) {
    this.id = id;
    this.supplier = supplier;
    this.items = items;
    this.status = OrderStatus.Pending;
    this.createdAt = new Date();
  }

  updateStatus(newStatus: OrderStatus): void {
    this.status = newStatus;
  }

  total(): number {
    return this.items.reduce((sum, p) => sum + p.price, 0);
  }
}

import type { Product } from "../Product";
import type { Supplier } from "../Supplier";
import { OrderStatus } from "../../enums/OrderStatus";

export interface IOrder {
  id: number;
  supplier: Supplier;
  items: Product[];
  status: OrderStatus;
  createdAt: Date;
}

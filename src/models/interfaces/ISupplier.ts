
import type { Product } from "../Product";
export interface ISupplier {
  id: number;
  name: string;
  location: string;
  contactNumber: string;
  products:Product[];
}
 
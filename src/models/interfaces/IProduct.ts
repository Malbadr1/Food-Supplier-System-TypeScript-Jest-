import { ProductCategory } from "../../enums/ProductCategory"; 

export interface IProduct {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
}

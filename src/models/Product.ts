import type { IProduct } from "./interfaces/IProduct";

import { ProductCategory } from "../enums/ProductCategory";

export class Product implements IProduct {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;

  constructor(id: number, name: string, price: number, category: ProductCategory) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }
}

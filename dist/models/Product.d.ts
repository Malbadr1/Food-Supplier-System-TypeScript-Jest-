import type { IProduct } from "./interfaces/IProduct.js";
import { ProductCategory } from "../enums/ProductCategory.js";
export declare class Product implements IProduct {
    id: number;
    name: string;
    price: number;
    category: ProductCategory;
    constructor(id: number, name: string, price: number, category: ProductCategory);
}
//# sourceMappingURL=Product.d.ts.map
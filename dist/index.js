"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./models/Product");
const Supplier_1 = require("./models/Supplier");
const ProductCategory_1 = require("./enums/ProductCategory");
const InventoryService_1 = require("./services/InventoryService");
const OrderStatus_1 = require("./enums/OrderStatus");
const OrderService_1 = require("./services/OrderService");
// Test: products
const apple = new Product_1.Product(1, "Apple - Gala (1pc)", 0.49, ProductCategory_1.ProductCategory.Fruit);
const milk = new Product_1.Product(2, "Organic Milk 1L", 1.19, ProductCategory_1.ProductCategory.Dairy);
console.log("=== Sample products ===");
[apple, milk].forEach(p => console.log(`${p.id}. ${p.name} - €${p.price} [${p.category}]`));
// Test: suppliers
const supplier1 = new Supplier_1.Supplier(1, "FreshFarms Austria", "Vienna", "+43 660 1234567");
const supplier2 = new Supplier_1.Supplier(2, "GreenLand Foods", "Graz", "+43 664 9876543");
// link products to suppliers
supplier1.addProduct(apple);
supplier1.addProduct(milk);
supplier2.addProduct(apple);
// print per-supplier products
supplier1.listProducts();
supplier2.listProducts();
const inventory = new InventoryService_1.InventoryService();
inventory.add(apple);
inventory.add(milk);
inventory.print();
// تجارب بحث
console.log("\nFind by id(1):", inventory.findById(1));
console.log("Find by name 'Organic Milk 1L':", inventory.findByName("Organic Milk 1L"));
const orderService = new OrderService_1.OrderService();
// طلب من المورد الأول على التفاح والحليب
const order1 = orderService.create(supplier1, [apple, milk]);
// طلب من المورد الثاني على التفاح فقط
const order2 = orderService.create(supplier2, [apple]);
orderService.print();
// تحديث حالة الطلب الأول
orderService.updateStatus(order1.id, OrderStatus_1.OrderStatus.Shipped);
orderService.updateStatus(order2.id, OrderStatus_1.OrderStatus.Delivered);
orderService.print();
//# sourceMappingURL=index.js.map
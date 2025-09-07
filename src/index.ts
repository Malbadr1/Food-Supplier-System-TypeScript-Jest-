import { Product } from "./models/Product";
import { Supplier } from "./models/Supplier";
import { ProductCategory } from "./enums/ProductCategory";
import { InventoryService } from "./services/InventoryService";
import { Order } from "./models/Order";
import { OrderStatus } from "./enums/OrderStatus";
import { OrderService } from "./services/OrderService";


// Test: products
const apple  = new Product(1, "Apple - Gala (1pc)", 0.49, ProductCategory.Fruit);
const milk   = new Product(2, "Organic Milk 1L",    1.19, ProductCategory.Dairy);

console.log("=== Sample products ===");
[apple, milk].forEach(p =>
  console.log(`${p.id}. ${p.name} - €${p.price} [${p.category}]`)
);

// Test: suppliers
const supplier1 = new Supplier(1, "FreshFarms Austria", "Vienna", "+43 660 1234567");
const supplier2 = new Supplier(2, "GreenLand Foods", "Graz", "+43 664 9876543");


// link products to suppliers
supplier1.addProduct(apple);
supplier1.addProduct(milk);
supplier2.addProduct(apple);

// print per-supplier products
supplier1.listProducts();
supplier2.listProducts();

const inventory = new InventoryService();
inventory.add(apple);
inventory.add(milk);

inventory.print();

// تجارب بحث
console.log("\nFind by id(1):", inventory.findById(1));
console.log("Find by name 'Organic Milk 1L':", inventory.findByName("Organic Milk 1L"));


const orderService = new OrderService();

// طلب من المورد الأول على التفاح والحليب
const order1 = orderService.create(supplier1, [apple, milk]);
// طلب من المورد الثاني على التفاح فقط
const order2 = orderService.create(supplier2, [apple]);

orderService.print();

// تحديث حالة الطلب الأول
orderService.updateStatus(order1.id, OrderStatus.Shipped);
orderService.updateStatus(order2.id, OrderStatus.Delivered);

orderService.print();
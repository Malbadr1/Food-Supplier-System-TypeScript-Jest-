"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const Order_1 = require("../models/Order");
class OrderService {
    constructor() {
        this.orders = [];
        this.nextId = 1;
    }
    create(supplier, items) {
        const order = new Order_1.Order(this.nextId++, supplier, items);
        this.orders.push(order);
        return order;
    }
    updateStatus(orderId, status) {
        const order = this.orders.find(o => o.id === orderId);
        if (!order)
            return false;
        order.updateStatus(status);
        return true;
    }
    list() {
        return this.orders;
    }
    print() {
        console.log("\n=== Orders ===");
        if (this.orders.length === 0) {
            console.log("(none)");
            return;
        }
        this.orders.forEach(o => {
            console.log(`#${o.id} | ${o.supplier.name} | items: ${o.items.length} | ` +
                `total: €${o.total().toFixed(2)} | ${o.status} | ${o.createdAt.toISOString()}`);
        });
    }
}
exports.OrderService = OrderService;
//# sourceMappingURL=OrderService.js.map
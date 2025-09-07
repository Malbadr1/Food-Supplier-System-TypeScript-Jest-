"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const OrderStatus_1 = require("../enums/OrderStatus");
class Order {
    constructor(id, supplier, items) {
        this.id = id;
        this.supplier = supplier;
        this.items = items;
        this.status = OrderStatus_1.OrderStatus.Pending;
        this.createdAt = new Date();
    }
    updateStatus(newStatus) {
        this.status = newStatus;
    }
    total() {
        return this.items.reduce((sum, p) => sum + p.price, 0);
    }
}
exports.Order = Order;
//# sourceMappingURL=Order.js.map
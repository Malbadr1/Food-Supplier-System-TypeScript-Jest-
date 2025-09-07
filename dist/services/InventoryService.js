"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryService = void 0;
class InventoryService {
    constructor() {
        // Registered products list
        this.items = [];
        // Stock quantities by product id
        this.stock = new Map();
    }
    // Register a product once
    add(product) {
        if (!this.items.find(p => p.id === product.id)) {
            this.items.push(product);
        }
    }
    // Set absolute stock (>= 0)
    setStock(productId, quantity) {
        if (!this.findById(productId)) {
            throw new Error(`Product ${productId} is not registered in inventory.`);
        }
        if (quantity < 0)
            throw new Error("Quantity cannot be negative.");
        this.stock.set(productId, quantity);
    }
    // Increase stock (> 0)
    increase(productId, delta) {
        if (delta <= 0)
            throw new Error("Increase delta must be > 0.");
        const current = this.getStock(productId);
        this.stock.set(productId, current + delta);
    }
    // Decrease stock (> 0) and not below zero
    decrease(productId, delta) {
        if (delta <= 0)
            throw new Error("Decrease delta must be > 0.");
        const current = this.getStock(productId);
        if (delta > current) {
            throw new Error(`Insufficient stock for product ${productId}. Have ${current}, need ${delta}.`);
        }
        this.stock.set(productId, current - delta);
    }
    // Read current stock (0 if unset)
    getStock(productId) {
        var _a;
        return (_a = this.stock.get(productId)) !== null && _a !== void 0 ? _a : 0;
    }
    // Helpers
    findById(id) {
        return this.items.find(p => p.id === id);
    }
    listAll() {
        return this.items;
    }
    // 🔍 Find a product by name
    findByName(name) {
        return this.items.find(p => p.name === name);
    }
    // 🖨️ Print all products and their stock
    print() {
        console.log("📦 Inventory contains:");
        for (const product of this.items) {
            const qty = this.getStock(product.id);
            console.log(`- ${product.name} [ID: ${product.id}] | Stock: ${qty}`);
        }
    }
}
exports.InventoryService = InventoryService;
//# sourceMappingURL=InventoryService.js.map
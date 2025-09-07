"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Supplier = void 0;
class Supplier {
    constructor(id, name, location, contactNumber) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.contactNumber = contactNumber;
        this.products = []; // ← start empty
    }
    addProduct(product) {
        this.products.push(product);
    }
    listProducts() {
        console.log(`\nProducts of ${this.name}:`);
        if (this.products.length === 0) {
            console.log("(none)");
            return;
        }
        this.products.forEach(p => console.log(`- ${p.name} (€${p.price}) [${p.category}]`));
    }
}
exports.Supplier = Supplier;
//# sourceMappingURL=Supplier.js.map
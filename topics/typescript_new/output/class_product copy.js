"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    stu_name;
    price;
    pId;
    isOrdered = false;
    inCard = false;
    constructor(stu_name, price, pId) {
        this.stu_name = stu_name,
            this.price = price,
            this.pId = pId;
    }
    addToCart() {
        this.inCard = true;
    }
    buyProduct() {
        if (this.inCard) {
            return `product ${this.stu_name} is ordered in ${this.price}`;
        }
        else {
            return ` No product in cart`;
        }
    }
}
// multiple products
var product = new Product("Iphone", 80000, 10);
product.addToCart();
console.log(product.buyProduct());
var product = new Product("google pixel", 100000, 10);
product.addToCart();
console.log(product.buyProduct());
//# sourceMappingURL=class_product%20copy.js.map
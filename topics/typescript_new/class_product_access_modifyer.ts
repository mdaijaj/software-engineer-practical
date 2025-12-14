class Product{
    private student_name: string; //this is can we access only block level
    protected price: number;   //protect we can access after make child
    pId: number;
    isOrdered= false
    inCard=false;
    constructor(student_name: string, price: number, pId: number){
        this.student_name= student_name,
        this.price= price,
        this.pId= pId
    }
    addToCart(): void{
        this.inCard=true
    }
    buyProduct(): string{
        if(this.inCard){
            return `product ${this.student_name} is ordered in ${this.price}`
        }else {
            return ` No product in cart`      
        }                                                     
    }
}


// // multiple products
// var product= new Product("Iphone", 80000, 10)
// product.addToCart();
// console.log(product.buyProduct())


class Order extends Product{
    constructor(){
        super("laptop", 100000, 403)
    }
    getPrice(){
        return this.price
    }
}


// console.log(product.student_name) //this is private not able to access
// console.log(product.price)


var order= new Order();
console.log("order", order.getPrice())
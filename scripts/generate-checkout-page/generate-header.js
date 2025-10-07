import { carts } from "../../data/cart.js";
import { products } from "../../data/products.js";
export function generate_header_payment(){
    let number_item = 0;
    carts.forEach(cart=>{
        products.forEach(product=>{
            if(cart.productId === product.id){
                number_item += cart.quantity;
            }
        })
    });
    console.log(number_item);
    document.querySelector('.payment-header').innerHTML = `Items (${number_item}):`;
}
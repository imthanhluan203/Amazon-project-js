import { generate_checkout } from "./generate-checkout-page/generate-delivery.js";
import { generate_payment } from "./generate-checkout-page/generate-payment.js";
import { generate_header_payment } from "./generate-checkout-page/generate-header.js";
import { load_products } from "../data/products.js";
new Promise((reso) =>{
    load_products(()=>{
        reso('hello');
    })
}).then(()=>{
    generate_checkout();
}).then(()=>{
    generate_payment();
}).then(()=>{
    generate_header_payment();
})
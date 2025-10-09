import { generate_checkout } from "./generate-checkout-page/generate-delivery.js";
import { generate_payment } from "./generate-checkout-page/generate-payment.js";
import { generate_header_payment } from "./generate-checkout-page/generate-header.js";
import { load_products } from "../data/products.js";
async function load_checkout_page() {
    let result = await load_products();
    console.log(result);
    generate_checkout();
    generate_payment();
    generate_header_payment();
    console.log('load page successful')
}
load_checkout_page();
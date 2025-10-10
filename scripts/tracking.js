import { orders } from "../data/order.js";
import { carts } from "../data/cart.js";
import {products, load_products } from "../data/products.js";
import { deliveryOption } from "../data/deliveryOption.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
function generate_tracking_page() {
    let total_item = 0;
    carts.forEach(cart => {
        total_item += cart.quantity;
    })

    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const productId = urlParams.get('productId');
    let productMatching;
    let cartMathching;
    let deliveryOptionMatching;
    products.forEach(product => {
        if(product.id === productId){
            productMatching = product;
        }
    });
    carts.forEach(cart=>{
        if(cart.productId === productMatching.id){
            cartMathching = cart;
        }
    })
    deliveryOption.forEach(option=>{
        if(cartMathching.deliveryId === option.id){
            deliveryOptionMatching = option;
        }
    });
    let today = dayjs();
    let day_delivery = today.add(deliveryOptionMatching.day, 'days');
    console.log(productId);
    let html =
    `
    <div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">
          Arriving on ${day_delivery.format('MMMM DD')}
        </div>

        <div class="product-info">
          ${productMatching.name}
        </div>

        <div class="product-info">
          Quantity: ${cartMathching.quantity}
        </div>

        <img class="product-image" src="${productMatching.image}">

        <div class="progress-labels-container">
          <div class="progress-label">
            Preparing
          </div>
          <div class="progress-label current-status">
            Shipped
          </div>
          <div class="progress-label">
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar"></div>
        </div>
    </div>
    `;
    document.querySelector('.main').innerHTML = html;
    document.querySelector('.cart-quantity').innerHTML = total_item;
}
async function load_tracking_page() {
    await load_products();
    generate_tracking_page();;
}
load_tracking_page();
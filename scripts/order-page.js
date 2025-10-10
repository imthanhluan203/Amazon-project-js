import { orders } from "../data/order.js";
import { carts } from "../data/cart.js";
import {products, load_products } from "../data/products.js";
import { deliveryOption } from "../data/deliveryOption.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
// console.log(orders);
// let orderId = orders[0].id;
// let orderTime = orders[0].orderTime
// const date = new Date(orderTime);
// const formatted = date.toLocaleString('en-US', {
//   month: 'long',
//   day: 'numeric'
// });
// let totalCost = (orders[0].totalCostCents/100).toFixed(2);
// console.log(orderId);
// console.log(orderTime);
// console.log(formatted); // 👉 "October 9"
// console.log(totalCost);
function generate_order_header() {
    let orderId = orders[0].id;
    let orderTime = orders[0].orderTime
    const date = new Date(orderTime);
    const formatted = date.toLocaleString('en-US', {
        month: 'long',
        day: 'numeric'
    });
    let totalCost = (orders[0].totalCostCents / 100).toFixed(2);
    document.querySelector('.js-order-info').innerHTML =
        `
            <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${formatted}</div>
            </div>
            <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${totalCost}</div>
            </div>
    `;
    document.querySelector('.js-order-id').innerHTML = 
    `
        <div class="order-header-label">Order ID:</div>
        <div>${orderId}</div>
    `
}
function generate_order_content(){
    let html = '';
    let total_item = 0;
    carts.forEach(cart => {
        total_item += cart.quantity;
    })
    orders[0].products.forEach(order => {
        let productMatching;
        let cartMathching;
        let deliveryOptionMatching;
        products.forEach(product => {
            if(product.id === order.productId){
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
        html += 
        `
            <div class="product-image-container">
              <img src="${productMatching.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${productMatching.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${day_delivery.format('MMMM DD')}
              </div>
              <div class="product-quantity">
                Quantity: ${order.quantity}
              </div>
              <button class="buy-again-button button-primary">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a>
                <button class="track-package-button button-secondary js-button-tracking" data-product-id=${productMatching.id}>
                  Track package
                </button>
              </a>
            </div>
        `
    });
    document.querySelector('.js-content-order-detail').innerHTML = html;
    document.querySelector('.cart-quantity').innerHTML = total_item;
}
async function generate_page_order() {
    await load_products();
    generate_order_header();
    generate_order_content();
    document.querySelectorAll('.js-button-tracking').forEach(button_track =>{
      button_track.addEventListener('click',()=>{
        window.location.href = `tracking.html?productId=${button_track.dataset.productId}`;
    })
})
}
generate_page_order();
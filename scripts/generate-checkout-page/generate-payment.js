import { carts } from "../../data/cart.js";
import { products } from "../../data/products.js";
import { deliveryOption } from "../../data/deliveryOption.js";
import { add_order,reset_orders } from "../../data/order.js";
export function generate_payment() {
  let cost = 0;
  carts.forEach(cart => {
    products.forEach(product => {
      if (cart.productId === product.id) {
        cost += product.priceCents * cart.quantity;
      }
    })
  });
  let shipping_fee = 0;
  carts.forEach(cart => {
    deliveryOption.forEach(option => {
      if (cart.deliveryId === option.id) {
        shipping_fee += option.price;
      }
    })
  });
  let tax = Math.round((cost + shipping_fee) * 0.1)
  let html =
    `
        <div class="payment-summary">
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div class="payment-header"></div>
            <div class="payment-summary-money">$${cost / 100}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${shipping_fee / 100}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${(cost + shipping_fee) / 100}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${tax / 100}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${(tax / 100 + (cost + shipping_fee) / 100).toFixed(2)}</div>
          </div>

          <button class="place-order-button button-primary js-place-order-button">
            Place your order
          </button>
        </div>
    `
  document.querySelector('.payment-summary').innerHTML = html;
  document.querySelector('.js-place-order-button')
    .addEventListener('click', async () => {
      reset_orders();
      let response = await fetch('https://supersimplebackend.dev/orders', {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart : carts
        })
      });
      let result = await response.json();
      add_order(result);
      console.log(localStorage.getItem('order'));
      window.location.href = 'orders.html';
    })
};
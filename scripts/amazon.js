localStorage.clear();
import {products, load_products } from "../data/products.js";
import { add_to_cart, calculateCartQuantity } from "../data/cart.js";
async function load_homepage() {
  await load_products();
  generate_homepage();
};
load_homepage();
// load_products(generate_homepage);
function generate_homepage() {
  let product_data = '';
  function render_amazon() {
    document.querySelector('.cart-quantity').innerHTML = Number(localStorage.getItem('n_product')) === 0 ? ' ' : Number(localStorage.getItem('n_product'));
  }
  products.forEach((value) => {
    product_data += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${value.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${value.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${value.get_image_url()}">
            <div class="product-rating-count link-primary">
              ${value.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${value.get_price()}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${value.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>
          <div class="added-to-cart added-id-${value.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>
          ${value.generate_chartLink()}
          <button class="add-to-cart-button button-primary" data-product-id = ${value.id}>
            Add to Cart
          </button>
        </div>
    `;
  });
  document.querySelector('.products-grid').innerHTML = product_data;
  document.querySelectorAll('.add-to-cart-button').forEach((value) => {
    let timeoutId;
    value.addEventListener('click', () => {
      add_to_cart(value.dataset.productId)
      let total = calculateCartQuantity();
      localStorage.setItem('n_product', total);
      render_amazon()
      clearTimeout(timeoutId)
      document.querySelector(`.added-id-${value.dataset.productId}`).classList.add('added-to-cart-my-style');
      timeoutId = setTimeout(() => {
        document.querySelector(`.added-id-${value.dataset.productId}`).classList.remove('added-to-cart-my-style');
      }, 2000);
    });
  });
}
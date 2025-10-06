import { carts } from "../data/cart.js";
import { products } from "../data/products.js";

function render_page(){
    document.querySelector('.checkout-header-middle-section').innerHTML =` 
            Checkout (<a class="return-to-home-link"
            href="amazon.html">${Number(localStorage.getItem('n_product'))} items</a>)
        `
}
render_page();
let content_checkout = '';
carts.forEach(element => {
    const productId = element.productId;
    let productMatching;
    products.forEach(product => {
        if (product.id === productId) {
            productMatching = product;
        };
    });
    content_checkout += `
        <div class="cart-item-container" data-checkout-Id = ${productMatching.id}>
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${productMatching.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${productMatching.name};
                </div>
                <div class="product-price">
                  $${(productMatching.priceCents/100).toFixed(2)};
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${element.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary delete-button" data-delete-Id = ${productMatching.id}>
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${productMatching.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${productMatching.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${productMatching.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
    `
});
document.querySelector('.order-summary').innerHTML = content_checkout;
document.querySelectorAll('.delete-button').forEach(value=>{
    value.addEventListener('click',()=>{
        document.querySelectorAll('.cart-item-container').forEach(x=>{
            if(x.dataset.checkoutId === value.dataset.deleteId){
                x.remove();
                carts.forEach((cart,index)=>{
                    
                    if(cart.productId == value.dataset.deleteId){
                        carts.splice(index,1);
                        let product_count = Number(localStorage.getItem('n_product'))
                        localStorage.setItem('n_product',product_count - cart.quantity);
                    }
                })
                localStorage.setItem('cart',JSON.stringify(carts));
            }
        })
        render_page();
    })
})

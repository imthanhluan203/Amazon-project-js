import { carts, calculateCartQuantity } from "../data/cart.js";
import { products } from "../data/products.js";

function render_page() {
    document.querySelector('.checkout-header-middle-section').innerHTML = ` 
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
                  ${productMatching.name}
                </div>
                <div class="product-price">
                  $${(productMatching.priceCents / 100).toFixed(2)}
                </div>
                <div class="product-quantity" data-pro-id=${productMatching.id}>
                  <span>
                    Quantity: <span class="quantity-label">${element.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary update-button" data-update-Id = ${productMatching.id}>
                    Update
                  </span>
                  <div class="update-area" data-display-id = ${productMatching.id}>
    
                  </div>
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
document.querySelectorAll('.delete-button').forEach(value => {
    value.addEventListener('click', () => {
        document.querySelectorAll('.cart-item-container').forEach(x => {
            if (x.dataset.checkoutId === value.dataset.deleteId) {
                x.remove();
                carts.forEach((cart, index) => {

                    if (cart.productId == value.dataset.deleteId) {
                        carts.splice(index, 1);
                        let product_count = Number(localStorage.getItem('n_product'))
                        localStorage.setItem('n_product', product_count - cart.quantity);
                    }
                })
                localStorage.setItem('cart', JSON.stringify(carts));
            }
        })
        render_page();
    })
})
document.querySelectorAll('.update-button').forEach(updat => {
    updat.addEventListener('click', () => {
        document.querySelectorAll('.update-area').forEach(value => {
            if (updat.dataset.updateId === value.dataset.displayId) {
                value.innerHTML = `
                <input type="text" class="quantity-input">
                <span class="link-primary save-update" data-update-Id = ${updat.dataset.updateId}>Save</span>
            `
                updat.classList.add('hide');
            };
        });
        document.querySelectorAll('.save-update').forEach(element => {
            element.addEventListener('click',()=>{
                if(element.dataset.updateId === updat.dataset.updateId){
                    updat.classList.remove('hide');
                }
                document.querySelectorAll('.product-quantity').forEach(value=>{
                    if (element.dataset.updateId === value.dataset.proId){
                        let value_update = Number(value.querySelector('.quantity-input').value);
                        value.querySelector('.quantity-label').innerHTML = value_update;
                        carts.forEach(cart=>{
                            if(cart.productId === element.dataset.updateId){
                                cart.quantity = value_update;
                            }
                        })
                        localStorage.setItem('cart',JSON.stringify(carts));
                        localStorage.setItem('n_product',calculateCartQuantity());
                        value.querySelector('.update-area').innerHTML = '';
                        render_page();
                    }
                });
            })
        })
    });
});



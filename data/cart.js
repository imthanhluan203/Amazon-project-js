export let carts = JSON.parse(localStorage.getItem('cart'));
export let num_product = Number(localStorage.getItem('n_product'));
if(!num_product){
    num_product = 0;
}
if(!carts){
    carts = [];
}
export function add_to_cart(productId){
    let cartQuantityDiv = document.querySelector('.cart-quantity');
    let numberQuan = Number(cartQuantityDiv.textContent);
    // let productId = value.dataset.productId;
    let value_of_pickedProduct = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
    let new_product;
    carts.forEach((value) => {
      if (value.productId === productId) {
        value.quantity += value_of_pickedProduct;
        new_product = value;
        num_product = numberQuan + value_of_pickedProduct;
        cartQuantityDiv.innerHTML = num_product;
      };
    });
    if (!new_product) {
      carts.push({
        'productId': productId,
        'quantity': value_of_pickedProduct
      });
      num_product = numberQuan + value_of_pickedProduct
      cartQuantityDiv.innerHTML = num_product;
    }
    localStorage.setItem('n_product',num_product);
    localStorage.setItem('cart',JSON.stringify(carts));
}
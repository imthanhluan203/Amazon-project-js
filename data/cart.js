export let carts = JSON.parse(localStorage.getItem('cart'));
export let num_product = Number(localStorage.getItem('n_product'));
if(!num_product){
    num_product = 0;
}
if(!carts){
    carts = [];
}
export function calculateCartQuantity(){
  let total = 0;
  carts.forEach(x=>{
    total += x.quantity;
  })
  return total;
}
export function add_to_cart(productId){
    let new_product;
    let value_of_pickedProduct = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);

    carts.forEach((value) => {
      if (value.productId === productId) {
        new_product = value;
        value.quantity += value_of_pickedProduct
      };
    });
    if (!new_product) {
      carts.push({
        'productId': productId,
        'quantity': value_of_pickedProduct,
        'deliveryId' : '0'
      });
    }
    localStorage.setItem('cart',JSON.stringify(carts));
}
export function save_to_cart(){
  localStorage.setItem('cart',JSON.stringify(carts));
}
export let orders = JSON.parse(localStorage.getItem('order'))||[];
export function add_order(order){
    orders.unshift(order);
    save_to_orders();
}
function save_to_orders(){
    localStorage.setItem('order',JSON.stringify(orders));
}
export function reset_orders(){
    orders = [];
    localStorage.setItem('order',JSON.stringify(orders));
}
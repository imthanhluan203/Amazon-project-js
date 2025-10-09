class Products{
  id;
  image;
  name;
  rating;
  priceCents;
  constructor(productDetails){
    this.id = productDetails.id;
    this.image = productDetails.image;
    this.name = productDetails.name;
    this.rating = productDetails.rating;
    this.priceCents = productDetails.priceCents;
  };
  get_image_url(){
    return `images/ratings/rating-${this.rating.stars * 10}.png`;
  };
  get_price(){
    return (this.priceCents / 100).toFixed(2);
  };
  generate_chartLink(){
    return '';
  }
};
class Clothing extends Products{
  sizeChartLink;//./data/clothing-size-chart.png
  constructor(productDetails){
    super(productDetails);
    this.sizeChartLink = productDetails.sizeChartLink;
  };
  generate_chartLink() {
    return `<a href="${this.sizeChartLink}" target = "_blank">Link size clothes</a>`
  }
}
export let products = [];
export async function load_products() {
  let response = await fetch('https://supersimplebackend.dev/products');
  let result = await response.json();
  products = result.map((productdetail) => {
      if(productdetail.type === 'clothing'){
        return new Clothing(productdetail);
      }
      return new Products(productdetail);
  });
  return 'load product successful';
}
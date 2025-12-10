# Amazon Project

A fully functional e-commerce web application built with vanilla JavaScript, HTML, and CSS that mimics Amazon's core features including product browsing, shopping cart management, checkout, and order tracking.

## Features

- **Product Catalog**: Browse a dynamic product grid with ratings, prices, and product details
- **Shopping Cart**: Add/remove items, update quantities, and manage delivery options
- **Checkout**: Review orders with detailed payment summary including tax calculations
- **Order Tracking**: Track package delivery status with real-time progress updates
- **Order History**: View all past orders with product details and delivery dates
- **Responsive Design**: Mobile-friendly interface that adapts to different screen sizes
- **Local Storage**: Persistent cart and order data using browser's localStorage
- **Product Types**: Support for different product types (clothing with size charts)

## Project Structure

```
javascript-amazon-project/
├── amazon.html                 # Home page - product catalog
├── checkout.html               # Checkout page - review order
├── orders.html                 # Orders page - order history
├── tracking.html               # Tracking page - package tracking
├── backend/
│   └── products.json          # Product data (45+ products)
├── data/
│   ├── cart.js                # Shopping cart management
│   ├── deliveryOption.js      # Delivery options (7/3/1 day)
│   ├── order.js               # Order management
│   └── products.js            # Product class definitions
├── scripts/
│   ├── amazon.js              # Home page logic
│   ├── checkout.js            # Checkout page logic
│   ├── order-page.js          # Orders page logic
│   ├── tracking.js            # Tracking page logic
│   └── generate-checkout-page/
│       ├── generate-delivery.js    # Delivery options rendering
│       ├── generate-header.js      # Checkout header rendering
│       └── generate-payment.js     # Payment summary rendering
├── styles/
│   ├── shared/
│   │   ├── general.css        # Global styles
│   │   └── amazon-header.css  # Header styles
│   └── pages/
│       ├── amazon.css         # Home page styles
│       ├── orders.css         # Orders page styles
│       ├── tracking.css       # Tracking page styles
│       └── checkout/
│           ├── checkout.css
│           └── checkout-header.css
└── images/
    ├── products/              # Product images
    ├── icons/                 # UI icons
    └── ratings/               # Star rating images
```

## Pages

### 1. **Home Page** (`amazon.html`)
- Displays a grid of 45+ products
- Product cards show image, name, rating, price
- Add to cart with quantity selector
- Responsive grid layout (8→7→6→5→4→3→2→1 columns)

### 2. **Checkout Page** (`checkout.html`)
- Review cart items with product details
- Update item quantities
- Delete items from cart
- Choose delivery options (7-day free, 3-day $4.99, 1-day $9.99)
- View order summary with itemized breakdown
- See tax calculation (10%)
- Place order button

### 3. **Orders Page** (`orders.html`)
- View all order history
- See order date and total cost
- List products in each order with delivery dates
- Track individual packages
- Buy again functionality (ready to implement)

### 4. **Tracking Page** (`tracking.html`)
- Track individual package delivery status
- Progress bar showing delivery stages
- Estimated delivery date
- Product information and quantity

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+ modules)
- **Storage**: LocalStorage API
- **Date Handling**: [Day.js](https://day.js.org/) (lightweight date library)

## Data Models

### Product
```javascript
{
  id: string,
  image: string,
  name: string,
  rating: { stars: number, count: number },
  priceCents: number,
  keywords: string[],
  type?: "clothing",
  sizeChartLink?: string
}
```

### Cart Item
```javascript
{
  productId: string,
  quantity: number,
  deliveryId: string (0-2)
}
```

### Delivery Option
```javascript
{
  id: string,
  day: number,
  price: number (in cents)
}
```

### Order
```javascript
{
  id: string,
  orderTime: timestamp,
  totalCostCents: number,
  products: [
    {
      productId: string,
      quantity: number
    }
  ]
}
```

## Key Features Implementation

### Cart Management
- [data/cart.js](data/cart.js) handles:
  - Add items to cart
  - Calculate cart quantity
  - Persist cart to localStorage
  - Update quantities
  - Delete items

### Delivery Options
- [data/deliveryOption.js](data/deliveryOption.js) provides three shipping options:
  - Standard (7 days, free)
  - Express (3 days, $4.99)
  - Priority (1 day, $9.99)

### Order Management
- [data/order.js](data/order.js) manages:
  - Store orders to localStorage
  - Fetch orders from backend API
  - Order history persistence

### Product Classes
- [data/products.js](data/products.js) defines:
  - Base `Products` class with common methods
  - `Clothing` subclass with size chart links
  - Dynamic product type loading

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required (except Day.js via CDN)

### Installation

1. Clone or download the project
2. Open `amazon.html` in your web browser
3. Start shopping!

### Usage

1. **Browse Products**: View products on the home page
2. **Add to Cart**: Select quantity and click "Add to Cart"
3. **Go to Checkout**: Click the Cart icon in header
4. **Choose Delivery**: Select delivery speed
5. **Review Order**: Check payment summary
6. **Place Order**: Click "Place your order"
7. **Track Package**: Go to Orders → Track package

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Notes

- All data is stored in browser's localStorage
- Orders are synced with SuperSimple Backend API
- Cart clears on home page reload (by design)
- Tax is calculated at 10% of subtotal + shipping

## Future Improvements

- Search and filter functionality
- User authentication
- Payment processing
- Product reviews and ratings
- Wishlist feature
- Return management
- Admin panel
- Database integration

## Credits

- Font: [Roboto](https://fonts.google.com/specimen/Roboto) via Google Fonts
- Date Library: [Day.js](https://day.js.org/)
- Backend: SuperSimple Backend API
- Icons and images included in project

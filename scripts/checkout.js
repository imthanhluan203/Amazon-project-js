import { generate_checkout } from "./generate-checkout-page/generate-delivery.js";
import { generate_payment } from "./generate-checkout-page/generate-payment.js";
import { generate_header_payment } from "./generate-checkout-page/generate-header.js";
generate_checkout();
generate_payment();
generate_header_payment();
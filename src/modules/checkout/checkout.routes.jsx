import { Routes, Route } from "react-router-dom";

import CheckoutPage from "./pages/CheckoutPage";
import ShippingAddressPage from "./pages/ShippingAddressPage";
import PaymentMethodsPage from "./pages/PaymentMethodsPage";

export default function CheckoutRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CheckoutPage />} />
      <Route path="shipping-address" element={<ShippingAddressPage />} />
      <Route path="payment" element={<PaymentMethodsPage />} />
    </Routes>
  );
}

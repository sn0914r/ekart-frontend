import { Routes, Route } from "react-router-dom";
import {
  OrdersListPage,
  OrderSuccessPage,
  OrderDetailsPage,
  PaymentCallbackPage,
} from "./pages";

const OrderRoutes = () => (
  <Routes>
    <Route path="/" element={<OrdersListPage />} />
    <Route path="success" element={<OrderSuccessPage />} />
    <Route path="payment-callback" element={<PaymentCallbackPage />} />
    <Route path=":id" element={<OrderDetailsPage />} />
  </Routes>
);

export default OrderRoutes;


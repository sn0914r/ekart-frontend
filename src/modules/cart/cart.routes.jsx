import { Routes, Route } from "react-router-dom";
import CartPage from "./page/CartPage";

export default function CartRoutes() {
  return (
    <Routes>
      <Route index element={<CartPage />} />
    </Routes>
  );
}

export { CartPage };

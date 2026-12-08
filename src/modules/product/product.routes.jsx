import { Routes, Route } from "react-router-dom";
import { ProductPage } from "./pages";

const ProductRoutes = () => {
  return (
    <Routes>
      <Route path="/:id" element={<ProductPage />} />
    </Routes>
  );
};

export default ProductRoutes;


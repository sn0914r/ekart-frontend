import { Routes, Route } from "react-router-dom";
import { ROUTES } from "@constants/routes";

import LandingPage from "@modules/product/pages/LandingPage";
import CartRoutes from "@modules/cart/cart.routes";
import CheckoutRoutes from "@modules/checkout/checkout.routes";
import OrderRoutes from "@modules/order/order.routes";
import AuthRoutes, {
  AuthLayout,
  ForgotPasswordPage,
  ResetPasswordPage,
} from "@modules/auth/auth.routes";
import ProductRoutes from "@modules/product/product.routes";
import WishlistRoutes from "@modules/wishlist/wishlist.routes";
import ProfileRoutes from "@modules/profile/profile.routes";

import { AboutPage, NotFoundPage, ForbiddenPage } from "./pages";

export default function Router() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      <Route path={`${ROUTES.CART}/*`} element={<CartRoutes />} />
      <Route path={ROUTES.CHECKOUT.ROOT} element={<CheckoutRoutes />} />
      <Route path={ROUTES.ORDERS.ROOT} element={<OrderRoutes />} />
      <Route path={ROUTES.AUTH.ROOT} element={<AuthRoutes />} />
      <Route element={<AuthLayout />}>
        <Route
          path={ROUTES.AUTH.FORGOT_PASSWORD}
          element={<ForgotPasswordPage />}
        />
        <Route
          path={ROUTES.AUTH.RESET_PASSWORD}
          element={<ResetPasswordPage />}
        />
      </Route>
      <Route path={ROUTES.PRODUCT.ROOT} element={<ProductRoutes />} />
      <Route path={ROUTES.WISHLIST.ROOT} element={<WishlistRoutes />} />
      <Route path={`${ROUTES.PROFILE}/*`} element={<ProfileRoutes />} />

      <Route path={ROUTES.ABOUT} element={<AboutPage />} />
      <Route path={ROUTES.FORBIDDEN} element={<ForbiddenPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

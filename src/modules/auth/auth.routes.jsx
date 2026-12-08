import { Routes, Route, Navigate, useSearchParams } from "react-router-dom";
import useAuthStore from "@app/authStore";
import { ROUTES } from "@constants/routes";
import AuthLayout from "./layout/AuthLayout";
import {
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
  ResetPasswordPage,
} from "./pages";

const AuthRoutes = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [searchParams] = useSearchParams();

  if (isAuthenticated) {
    const redirectTo = searchParams.get("redirectTo");
    const target =
      redirectTo && !redirectTo.startsWith("/auth")
        ? redirectTo
        : ROUTES.PROFILE;
    return <Navigate to={target} replace />;
  }

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
      </Route>
    </Routes>
  );
};

export default AuthRoutes;
export { AuthLayout, ForgotPasswordPage, ResetPasswordPage };

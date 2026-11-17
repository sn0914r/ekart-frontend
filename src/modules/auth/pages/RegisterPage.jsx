import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@constants/routes";
import { AuthHeader, AuthFooter, RegisterForm } from "../components";

export default function RegisterPage() {
  return (
    <>
      <AuthHeader
        title="Create Account."
        subtitle="Join eKart and discover your next favorite style."
      />

      <RegisterForm />

      <AuthFooter variant="vertical">
        <AuthFooter.Link to={ROUTES.PROFILE}>
          <ArrowLeft size={16} /> Back to Profile
        </AuthFooter.Link>
        <AuthFooter.Link to={ROUTES.AUTH.LOGIN}>
          Already have an account? Login
        </AuthFooter.Link>
      </AuthFooter>
    </>
  );
}

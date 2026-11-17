import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "@lib/toast";
import { ROUTES } from "@constants/routes";
import { AuthHeader, AuthFooter, LoginForm } from "../components";

export default function LoginPage() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("expired") === "true") {
      toast.error("Your session has expired. Please log in again.", {
        duration: 7000,
      });
    }
  }, [searchParams]);

  return (
    <>
      <AuthHeader
        title="Welcome Back."
        subtitle="Continue your shopping journey."
      />

      <LoginForm />

      <AuthFooter>
        <AuthFooter.Link to={ROUTES.PROFILE}>
          <ArrowLeft size={16} /> Back to Profile
        </AuthFooter.Link>
        <AuthFooter.Link to={ROUTES.AUTH.SIGNUP}>
          No access? Join Now
        </AuthFooter.Link>
      </AuthFooter>
    </>
  );
}

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "@lib/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { ROUTES } from "@constants/routes";
import { loginSchema } from "../auth.schema";
import { useLoginMutation } from "../auth.query";
import { applyFormErrors } from "./authHooks.utils";

export default function useLoginForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const loginMutation = useLoginMutation();

  const emailParam = searchParams.get("email");
  const passwordParam = searchParams.get("password");

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: emailParam || "",
      password: passwordParam || "",
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      toast.info("Logging in...");
      await loginMutation.mutateAsync({
        email: data.email,
        password: data.password,
      });
      toast.success("Logged in successfully");
      const redirectTo = searchParams.get("redirectTo") || ROUTES.HOME;
      navigate(redirectTo, { replace: true });
    } catch (error) {
      applyFormErrors(error, form.setError, "Failed to login");
    }
  });

  const hasAutoLogged = useRef(false);

  useEffect(() => {
    if (emailParam && passwordParam && !hasAutoLogged.current) {
      hasAutoLogged.current = true;
      const autoLogin = async () => {
        try {
          toast.info("Auto logging in...");
          await loginMutation.mutateAsync({
            email: emailParam,
            password: passwordParam,
          });
          toast.success(`Automatically authenticated as ${emailParam}`);
          const redirectTo = searchParams.get("redirectTo") || ROUTES.HOME;
          navigate(redirectTo, { replace: true });
        } catch (error) {
          toast.error(error.message || "Failed to auto-login");
        }
      };
      autoLogin();
    }
  }, [emailParam, passwordParam, loginMutation, navigate, searchParams]);

  return {
    register: form.register,
    errors: form.formState.errors,
    isSubmitting:
      form.formState.isSubmitting ||
      (!!(emailParam && passwordParam) && loginMutation.isPending),
    onSubmit,
  };
}

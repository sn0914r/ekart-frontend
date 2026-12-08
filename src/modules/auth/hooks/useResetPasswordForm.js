import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "@lib/toast";
import { ROUTES } from "@constants/routes";
import { resetPasswordSchema } from "../auth.schema";
import { useResetPasswordMutation } from "../auth.query";
import { applyFormErrors, useCountdownRedirect } from "./authHooks.utils";

export default function useResetPasswordForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const resetPasswordMutation = useResetPasswordMutation();

  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const { countdown, resetCountdown } = useCountdownRedirect(
    isSuccess,
    ROUTES.HOME,
    10,
  );

  const form = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    if (!token) {
      toast.error("Password reset token is missing or invalid");
      return;
    }

    try {
      toast.info("Updating password...");
      const response = await resetPasswordMutation.mutateAsync({
        token,
        newPassword: data.newPassword,
      });

      const message =
        response?.message || "Password has been reset successfully";
      toast.success(message);
      setSuccessMessage(message);
      setIsSuccess(true);
      resetCountdown(10);
    } catch (error) {
      applyFormErrors(error, form.setError, "Failed to reset password");
    }
  });

  return {
    register: form.register,
    errors: form.formState.errors,
    isSubmitting:
      form.formState.isSubmitting || resetPasswordMutation.isPending,
    onSubmit,
    isSuccess,
    successMessage,
    countdown,
    handleGoHome: () => navigate(ROUTES.HOME),
    hasToken: Boolean(token),
    handleRequestNewLink: () => navigate(ROUTES.AUTH.FORGOT_PASSWORD),
  };
}

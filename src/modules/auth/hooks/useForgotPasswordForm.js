import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { toast } from "@lib/toast";
import { ROUTES } from "@constants/routes";
import { forgotPasswordSchema } from "../auth.schema";
import { useForgotPasswordMutation } from "../auth.query";
import { applyFormErrors, useCountdownRedirect } from "./authHooks.utils";

export default function useForgotPasswordForm() {
  const navigate = useNavigate();
  const forgotPasswordMutation = useForgotPasswordMutation();

  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");

  const { countdown, resetCountdown } = useCountdownRedirect(
    isSuccess,
    ROUTES.HOME,
    10,
  );

  const form = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      toast.info("Sending reset link...");
      const response = await forgotPasswordMutation.mutateAsync({
        email: data.email,
      });

      const message =
        response?.message || "Password reset link sent successfully";
      toast.success(message);
      setSuccessMessage(message);
      setSubmittedEmail(data.email);
      setIsSuccess(true);
      resetCountdown(10);
    } catch (error) {
      applyFormErrors(error, form.setError, "Failed to request password reset");
    }
  });

  const handleReset = () => {
    setIsSuccess(false);
    setSubmittedEmail("");
    resetCountdown(10);
  };

  const handleResend = async () => {
    if (!submittedEmail) return;
    try {
      toast.info("Resending reset link...");
      await forgotPasswordMutation.mutateAsync({ email: submittedEmail });
      toast.success("Reset link sent again");
      resetCountdown(10);
    } catch (error) {
      toast.error(error.message || "Failed to resend reset link");
    }
  };

  return {
    register: form.register,
    errors: form.formState.errors,
    isSubmitting:
      form.formState.isSubmitting || forgotPasswordMutation.isPending,
    onSubmit,
    isSuccess,
    successMessage,
    submittedEmail,
    countdown,
    handleGoHome: () => navigate(ROUTES.HOME),
    handleReset,
    handleResend,
  };
}

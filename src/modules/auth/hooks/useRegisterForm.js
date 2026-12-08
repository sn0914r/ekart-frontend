import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { toast } from "@lib/toast";
import { ROUTES } from "@constants/routes";
import { registerSchema } from "../auth.schema";
import { useRegisterMutation } from "../auth.query";
import { applyFormErrors } from "./authHooks.utils";

export default function useRegisterForm() {
  const navigate = useNavigate();
  const signUpMutation = useRegisterMutation();

  const form = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      toast.info("Creating account...");
      await signUpMutation.mutateAsync({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      toast.success("Signed up successfully");
      navigate(ROUTES.HOME, { replace: true });
    } catch (error) {
      applyFormErrors(error, form.setError, "Failed to sign up");
    }
  });

  return {
    register: form.register,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    onSubmit,
  };
}

import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { ROUTES } from "@constants/routes";
import { AuthInput, Button as AuthButton } from "@shared/components";
import { useLoginForm } from "../hooks";

const S = {
  Form: styled.form`
    display: flex;
    flex-direction: column;
    gap: 2rem;
    width: 100%;
  `,
  ErrorMessage: styled.div`
    color: var(--color-error);
    font-size: 0.85rem;
  `,
  ForgotPasswordLink: styled.button`
    background: none;
    border: none;
    padding: 0;
    margin-top: -1rem;
    font-family: inherit;
    font-size: 0.85rem;
    color: var(--text-secondary);
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
    align-self: flex-end;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.7;
      color: var(--text-primary);
    }
  `,
};

const LoginForm = () => {
  const navigate = useNavigate();
  const { register, errors, isSubmitting, onSubmit } = useLoginForm();

  return (
    <S.Form onSubmit={onSubmit}>
      <AuthInput
        label="Email Address"
        placeholder="Enter your email"
        icon={Mail}
        error={errors.email}
        {...register("email")}
        autoComplete="email"
      />

      <AuthInput
        label="Password"
        type="password"
        placeholder="Enter your password"
        icon={Lock}
        error={errors.password}
        {...register("password")}
        autoComplete="current-password"
      />

      <S.ForgotPasswordLink
        type="button"
        onClick={() => navigate(ROUTES.AUTH.FORGOT_PASSWORD)}
      >
        Forgot password?
      </S.ForgotPasswordLink>

      {errors.root && <S.ErrorMessage>{errors.root.message}</S.ErrorMessage>}

      <AuthButton type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Authenticating..." : "Login to eKart"}
      </AuthButton>
    </S.Form>
  );
};

export default LoginForm;

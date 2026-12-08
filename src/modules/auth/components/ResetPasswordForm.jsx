import { useEffect } from "react";
import styled from "@emotion/styled";
import { Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import { AuthInput, Button as AuthButton } from "@shared/components";
import { useResetPasswordForm } from "../hooks";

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
  StatusContainer: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    width: 100%;
    gap: 1.75rem;
  `,
  IconBadge: styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    border: 1px solid var(--color-border);
    color: var(--text-primary);
    background-color: var(--bg-primary);
  `,
  DescriptionText: styled.p`
    font-size: 0.95rem;
    color: var(--text-secondary);
    line-height: 1.6;
    margin: 0;
    max-width: 380px;

    strong {
      color: var(--text-primary);
      font-weight: 600;
    }
  `,
  CountdownContainer: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    max-width: 340px;
  `,
  CountdownLabel: styled.span`
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose);
    color: var(--text-secondary);
  `,
  ProgressBarWrapper: styled.div`
    width: 100%;
    height: 2px;
    background-color: var(--color-border-light);
    overflow: hidden;
  `,
  ProgressBarFill: styled.div`
    height: 100%;
    background-color: var(--color-black);
    transition: width 1s linear;
    width: ${({ $percent }) => `${$percent}%`};
  `,
  ActionGroup: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: 1rem;
  `,
};

const ResetPasswordForm = ({ onSuccess, onStatusChange }) => {
  const {
    register,
    errors,
    isSubmitting,
    onSubmit,
    isSuccess,
    successMessage,
    countdown,
    handleGoHome,
    hasToken,
    handleRequestNewLink,
  } = useResetPasswordForm();

  useEffect(() => {
    if (isSuccess && onSuccess) {
      onSuccess({ message: successMessage });
    }
  }, [isSuccess, successMessage, onSuccess]);

  useEffect(() => {
    if (!hasToken && onStatusChange) {
      onStatusChange("invalid_token");
    }
  }, [hasToken, onStatusChange]);

  if (!hasToken) {
    return (
      <S.StatusContainer>
        <S.IconBadge>
          <AlertCircle size={28} strokeWidth={1.5} />
        </S.IconBadge>

        <S.DescriptionText>
          This password reset link is invalid or has expired. Please request a new link to regain access.
        </S.DescriptionText>

        <S.ActionGroup>
          <AuthButton type="button" onClick={handleRequestNewLink}>
            Request New Reset Link
          </AuthButton>
        </S.ActionGroup>
      </S.StatusContainer>
    );
  }

  if (isSuccess) {
    const progressPercent = ((10 - countdown) / 10) * 100;

    return (
      <S.StatusContainer>
        <S.IconBadge>
          <CheckCircle2 size={28} strokeWidth={1.5} />
        </S.IconBadge>

        <S.DescriptionText>
          Your password has been updated successfully. You can now use your new credentials to sign in.
        </S.DescriptionText>

        <S.CountdownContainer>
          <S.CountdownLabel>
            Redirecting to home in {countdown} {countdown === 1 ? "second" : "seconds"}
          </S.CountdownLabel>
          <S.ProgressBarWrapper>
            <S.ProgressBarFill $percent={progressPercent} />
          </S.ProgressBarWrapper>
        </S.CountdownContainer>

        <S.ActionGroup>
          <AuthButton type="button" onClick={handleGoHome}>
            Return to Home Now
          </AuthButton>
        </S.ActionGroup>
      </S.StatusContainer>
    );
  }

  return (
    <S.Form onSubmit={onSubmit}>
      <AuthInput
        label="Enter new Password"
        type="password"
        placeholder="Enter at least 6 characters"
        icon={Lock}
        error={errors.newPassword}
        {...register("newPassword")}
        autoComplete="new-password"
      />

      <AuthInput
        label="Confirm new Password"
        type="password"
        placeholder="Re-enter your new password"
        icon={Lock}
        error={errors.confirmPassword}
        {...register("confirmPassword")}
        autoComplete="new-password"
      />

      {errors.root && (
        <S.ErrorMessage>{errors.root.message}</S.ErrorMessage>
      )}

      <AuthButton type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Updating Password..." : "Reset Password"}
      </AuthButton>
    </S.Form>
  );
};

export default ResetPasswordForm;


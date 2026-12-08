import styled from "@emotion/styled";
import { Mail, CheckCircle2, Clock } from "lucide-react";
import { AuthInput, Button as AuthButton } from "@shared/components";
import { useForgotPasswordForm } from "../hooks";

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
  InlineStatusWrapper: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
  `,
  StatusBanner: styled.div`
    background-color: var(--color-subtle-bg);
    border: 1px solid var(--color-subtle-border);
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
  `,
  BannerHeader: styled.div`
    display: flex;
    align-items: center;
    gap: 0.75rem;
  `,
  IconWrap: styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-primary);
  `,
  BannerTitle: styled.h4`
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
    letter-spacing: var(--letter-spacing-tight);
  `,
  BannerMessage: styled.p`
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.5;
    margin: 0;

    strong {
      color: var(--text-primary);
      font-weight: 600;
    }
  `,
  CountdownRow: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--color-border-light);
    font-size: 0.8rem;
    color: var(--text-secondary);
  `,
  ActionGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
  `,
  LinksRow: styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.25rem;
    font-size: 0.85rem;
  `,
  TextLinkButton: styled.button`
    background: none;
    border: none;
    color: var(--text-secondary);
    font-size: 0.85rem;
    font-family: inherit;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 4px;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  DividerDot: styled.span`
    color: var(--color-border);
  `,
};

const ForgotPasswordForm = () => {
  const {
    register,
    errors,
    isSubmitting,
    onSubmit,
    isSuccess,
    submittedEmail,
    countdown,
    handleGoHome,
    handleReset,
    handleResend,
  } = useForgotPasswordForm();

  if (isSuccess) {
    return (
      <S.InlineStatusWrapper>
        <S.StatusBanner>
          <S.BannerHeader>
            <S.IconWrap>
              <CheckCircle2 size={20} strokeWidth={1.75} />
            </S.IconWrap>
            <S.BannerTitle>Recovery Link Sent</S.BannerTitle>
          </S.BannerHeader>

          <S.BannerMessage>
            We have sent password reset instructions to{" "}
            <strong>{submittedEmail}</strong>. Please follow the link in the
            message to reset your password.
          </S.BannerMessage>

          <S.CountdownRow>
            <Clock size={14} />
            <span>
              Redirecting to home in {countdown}{" "}
              {countdown === 1 ? "second" : "seconds"}...
            </span>
          </S.CountdownRow>
        </S.StatusBanner>

        <S.ActionGroup>
          <AuthButton type="button" onClick={handleGoHome}>
            Return to Home Now
          </AuthButton>

          <S.LinksRow>
            <S.TextLinkButton
              type="button"
              onClick={handleResend}
              disabled={isSubmitting}
            >
              Resend link
            </S.TextLinkButton>
            <S.DividerDot>•</S.DividerDot>
            <S.TextLinkButton type="button" onClick={handleReset}>
              Use different email
            </S.TextLinkButton>
          </S.LinksRow>
        </S.ActionGroup>
      </S.InlineStatusWrapper>
    );
  }

  return (
    <S.Form onSubmit={onSubmit}>
      <AuthInput
        label="Email Address"
        placeholder="Enter your registered email"
        icon={Mail}
        error={errors.email}
        {...register("email")}
        autoComplete="email"
      />

      {errors.root && <S.ErrorMessage>{errors.root.message}</S.ErrorMessage>}

      <AuthButton type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending Reset Link..." : "Send Reset Link"}
      </AuthButton>
    </S.Form>
  );
};

export default ForgotPasswordForm;

import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";

const S = {
  ErrorContainer: styled.div`
    text-align: center;
    padding: 5rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
  `,
  Title: styled.h2`
    font-family: var(--font-serif);
    font-size: 2rem;
    letter-spacing: -0.02em;
    margin: 0;
    text-transform: uppercase;
    color: var(--text-primary);
  `,
  ErrorText: styled.p`
    font-size: 1rem;
    color: var(--text-secondary);
    line-height: 1.6;
    max-width: 400px;
    margin: 0 auto;
  `,
  ActionBtn: styled.button`
    background-color: #000;
    color: #fff;
    border: none;
    padding: 1rem 2rem;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    cursor: pointer;
    margin-top: 1rem;
    transition: all 0.3s ease;

    &:hover {
      background-color: #222;
    }
  `,
};

const ErrorMessage = ({
  error,
  onRetry,
  heading,
  children,
  actionLabel: customActionLabel,
  onAction: customOnAction,
}) => {
  const navigate = useNavigate();

  let title = "Server error";
  let message =
    error?.message || "Something went wrong. Please try again later.";
  let actionLabel = customActionLabel || (onRetry ? "Retry" : null);
  let onAction = customOnAction || onRetry;

  if (error?.code === "UNAUTHORIZED_ERROR") {
    title = "Session Expired";
    message = "Your session has expired. Please sign in again.";
    actionLabel = customActionLabel || "Go to Login";
    onAction = customOnAction || (() => navigate("/auth/login"));
  } else if (
    error?.code === "NETWORK_ERROR" ||
    error?.message === "Failed to fetch"
  ) {
    title = "Server Error";
    message = "Something went wrong while loading this page.";
    actionLabel = customActionLabel || "Retry";
    onAction = customOnAction || onRetry || (() => window.location.reload());
  }

  return (
    <S.ErrorContainer>
      <S.Title>{heading || title}</S.Title>
      <S.ErrorText>{children || message}</S.ErrorText>
      {actionLabel && onAction && (
        <S.ActionBtn onClick={onAction}>{actionLabel}</S.ActionBtn>
      )}
    </S.ErrorContainer>
  );
};

export default ErrorMessage;

import styled from "@emotion/styled";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useBackNavigation } from "@shared/hooks/useBackNavigation";
import { ROUTES } from "@constants/routes";

const S = {
  EmptyState: styled.div`
    text-align: center;
    padding: 5rem 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    position: relative;
    min-height: 50vh;
    min-height: 50dvh;
  `,
  BackLink: styled.button`
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    position: absolute;
    top: 1rem;
    left: 0;
    text-decoration: none;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
  PageTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: 2.5rem;
    letter-spacing: -0.02em;
    margin: 0;
    text-transform: uppercase;
    color: var(--text-primary);
  `,
  Message: styled.p`
    font-size: 1rem;
    color: var(--text-secondary);
    line-height: 1.6;
    max-width: 400px;
    margin: 0 auto;
  `,
  LoginBtn: styled.button`
    background-color: #000;
    color: #fff;
    border: 1px solid #000;
    padding: 1rem 2rem;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background-color: #222;
      border-color: #222;
    }
  `,
};

const AuthPrompt = ({
  title = "Please Login",
  message = "You need to be logged in to view this page.",
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const goBack = useBackNavigation(ROUTES.HOME);

  return (
    <S.EmptyState>
      <S.BackLink onClick={goBack}>
        <ArrowLeft size={16} /> Continue Shopping
      </S.BackLink>
      <S.PageTitle>{title}</S.PageTitle>
      <S.Message>{message}</S.Message>
      <S.LoginBtn
        onClick={() => {
          const currentUrl = encodeURIComponent(
            location.pathname + location.search,
          );
          navigate(`${ROUTES.AUTH.LOGIN}?redirectTo=${currentUrl}`);
        }}
      >
        Login to Continue
      </S.LoginBtn>
    </S.EmptyState>
  );
};

export default AuthPrompt;

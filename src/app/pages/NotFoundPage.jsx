import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@constants/routes";

const S = {
  NotFoundWrapper: styled.section`
    min-height: 100vh;
    min-height: 100dvh;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 0 2rem;
  `,
  ErrorCode: styled.h1`
    font-family: var(--font-serif);
    font-weight: 800;
    font-size: 45vw;
    line-height: 0.8;
    margin: 0;
    margin-bottom: -5vw;
    letter-spacing: -0.05em;
    color: #e5e5e5;
    z-index: 1;
    user-select: none;

    @media (min-width: 768px) {
      font-size: 15vw;
      margin-bottom: -3vw;
    }
  `,
  Content: styled.div`
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  `,
  Message: styled.h2`
    font-family: var(--font-serif);
    font-size: 3rem;
    letter-spacing: -0.02em;
    margin: 0;
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  `,
  Description: styled.p`
    font-size: 1rem;
    color: var(--text-secondary);
    opacity: 0.6;
    max-width: 400px;
    line-height: 1.6;
  `,
  BackBtn: styled(Link)`
    background-color: #000;
    color: #fff;
    text-decoration: none;
    padding: 1.2rem 2rem;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: all 0.3s ease;

    &:hover {
      background-color: #222;
      transform: translateY(-2px);
    }
  `,
};

const NotFoundPage = ({
  errorCode = "404",
  title = "Page Not Found.",
  message = "This page is unavailable or may have been moved.",
  buttonLink = ROUTES.HOME,
  buttonText = "Back to the Shop",
}) => {
  return (
    <S.NotFoundWrapper>
      <S.ErrorCode>{errorCode}</S.ErrorCode>
      <S.Content>
        <S.Message>{title}</S.Message>
        <S.Description>{message}</S.Description>
        <S.BackBtn to={buttonLink}>
          <ArrowLeft size={16} /> {buttonText}
        </S.BackBtn>
      </S.Content>
    </S.NotFoundWrapper>
  );
};

export default NotFoundPage;

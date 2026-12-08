import styled from "@emotion/styled";
import { Outlet } from "react-router-dom";
import Image from "@assets/auth-layout.png";

const S = {
  FullHeightContainer: styled.div`
    min-height: 100vh;
    min-height: 100dvh;
    width: 100%;
    overflow: hidden;
  `,
  RowWrapper: styled.div`
    min-height: 100vh;
    min-height: 100dvh;
  `,
  ImageWrapper: styled.div`
    height: 100vh;
    height: 100dvh;
    width: 100%;
    position: relative;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      filter: brightness(0.8);
    }

    &::after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: var(--color-overlay);
    }
  `,
  FormSection: styled.div`
    height: 100vh;
    height: 100dvh;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: var(--bg-primary);
    padding: 2rem;

    @media (max-width: 768px) {
      height: auto;
      min-height: 100vh;
      min-height: 100dvh;
      padding: 4rem 1.5rem;
    }
  `,
  FormContent: styled.div`
    width: 100%;
    max-width: 440px;
    animation: fadeIn 0.8s ease-out;

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
};

const AuthLayout = () => {
  return (
    <S.FullHeightContainer className="container-fluid p-0">
      <S.RowWrapper className="row g-0">
        <div className="col-12 col-lg-6 d-none d-lg-block">
          <S.ImageWrapper>
            <img src={Image} alt="Auth Visual" />
          </S.ImageWrapper>
        </div>

        <div className="col-12 col-lg-6">
          <S.FormSection>
            <S.FormContent>
              <Outlet />
            </S.FormContent>
          </S.FormSection>
        </div>
      </S.RowWrapper>
    </S.FullHeightContainer>
  );
};

export default AuthLayout;

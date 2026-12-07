import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, User } from "lucide-react";
import { ROUTES } from "@constants/routes";
import { useBackNavigation } from "@shared/hooks";
import profileLayoutImage from "@assets/profile-layout.png";

const S = {
  FullHeightContainer: styled.div`
    position: relative;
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
      display: block;
    }
  `,
  ContentSection: styled.div`
    position: relative;
    height: 100vh;
    height: 100dvh;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: var(--bg-primary);
    padding: 2rem;
    overflow-y: auto;

    @media (max-width: 991px) {
      height: auto;
      min-height: 100vh;
      min-height: 100dvh;
      padding: 4rem 1.5rem;
    }
  `,
  InnerContent: styled.div`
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
  TopNavOverlay: styled.div`
    position: absolute;
    top: 2rem;
    left: 0;
    right: 0;
    z-index: 2;
    pointer-events: none;

    @media (max-width: 991px) {
      top: 1.5rem;
    }
  `,
  BackButton: styled.button`
    pointer-events: auto;
    background: none;
    border: none;
    padding: 0;
    color: var(--text-secondary);
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
  IconWrapper: styled.div`
    margin-bottom: 2rem;
    color: var(--color-black, #000);
  `,
  Title: styled.h1`
    font-family: var(--font-serif);
    font-size: 3rem;
    margin-bottom: 1rem;
    color: var(--text-primary, #000);
    font-weight: 400;
    letter-spacing: -0.02em;
  `,
  Description: styled.p`
    font-size: 1rem;
    line-height: 1.6;
    color: var(--text-secondary, #666);
    margin-bottom: 3rem;
    font-family: var(--font-sans);
  `,
  ActionGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
  `,
  ActionBtn: styled(Link)`
    width: 100%;
    padding: 1.2rem;
    display: flex;
    gap: 0.5rem;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    font-weight: 700;
    font-family: var(--font-sans);
    letter-spacing: 0.1em;
    border: none;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.2s ease;
    background: ${(props) =>
      props.$variant === "secondary"
        ? "var(--bg-secondary, #f5f5f5)"
        : "var(--color-black, #000)"};
    color: ${(props) =>
      props.$variant === "secondary"
        ? "var(--text-primary, #000)"
        : "var(--bg-white, #fff)"};

    &:hover {
      opacity: 0.85;
    }
  `,
};

const GuestProfile = () => {
  const goBack = useBackNavigation(ROUTES.HOME);

  return (
    <S.FullHeightContainer className="container-fluid p-0">
      <S.TopNavOverlay>
        <div className="container">
          <S.BackButton type="button" onClick={goBack}>
            <ArrowLeft size={16} /> Continue Shopping
          </S.BackButton>
        </div>
      </S.TopNavOverlay>

      <S.RowWrapper className="row g-0">
        <div className="col-12 col-lg-6">
          <S.ContentSection>
            <S.InnerContent>
              <S.IconWrapper>
                <User size={40} strokeWidth={1} />
              </S.IconWrapper>

              <S.Title>Welcome</S.Title>
              <S.Description>
                Log in or create an account to track your orders and save your
                wishlist.
              </S.Description>

              <S.ActionGroup>
                <S.ActionBtn to={ROUTES.AUTH.LOGIN}>
                  LOGIN TO YOUR ACCOUNT <ArrowRight size={16} />
                </S.ActionBtn>

                <S.ActionBtn $variant="secondary" to={ROUTES.AUTH.SIGNUP}>
                  CREATE NEW ACCOUNT <ArrowRight size={16} />
                </S.ActionBtn>
              </S.ActionGroup>
            </S.InnerContent>
          </S.ContentSection>
        </div>

        <div className="col-12 col-lg-6 d-none d-lg-block">
          <S.ImageWrapper>
            <img src={profileLayoutImage} alt="Fashion collection" />
          </S.ImageWrapper>
        </div>
      </S.RowWrapper>
    </S.FullHeightContainer>
  );
};

export default GuestProfile;

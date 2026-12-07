import styled from "@emotion/styled";
import { ArrowLeft } from "lucide-react";
import { useBackNavigation } from "@shared/hooks/useBackNavigation";
import { ROUTES } from "@constants/routes";

const S = {
  BackLinkWrapper: styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
  `,
  BackButton: styled.button`
    background: none;
    border: none;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
  PageTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: 2.5rem;
    margin-bottom: 2rem;
    text-transform: uppercase;
    letter-spacing: -0.02em;

    @media (max-width: 576px) {
      font-size: 1.75rem;
      margin-bottom: 1.5rem;
      word-wrap: break-word;
    }
  `,
};

const WishlistHeader = ({ itemCount = 0 }) => {
  const goBack = useBackNavigation(ROUTES.HOME);

  return (
    <>
      <S.BackLinkWrapper>
        <S.BackButton onClick={goBack}>
          <ArrowLeft size={16} /> Continue Shopping
        </S.BackButton>
      </S.BackLinkWrapper>

      <S.PageTitle>My Wishlist ({itemCount})</S.PageTitle>
    </>
  );
};

export default WishlistHeader;

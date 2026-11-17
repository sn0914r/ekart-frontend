import styled from "@emotion/styled";
import { ArrowLeft } from "lucide-react";
import { useBackNavigation } from "@shared/hooks/useBackNavigation";
import { ROUTES } from "@constants/routes";

const S = {
  HeaderContainer: styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
  `,
  BackLink: styled.button`
    background: none;
    border: none;
    padding: 0;
    color: var(--text-secondary);
    display: flex;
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
};

const CartHeader = () => {
  const goBack = useBackNavigation(ROUTES.HOME);

  return (
    <S.HeaderContainer>
      <S.BackLink onClick={goBack}>
        <ArrowLeft size={16} /> Continue Shopping
      </S.BackLink>
    </S.HeaderContainer>
  );
};

export default CartHeader;

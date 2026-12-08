import styled from "@emotion/styled";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBackNavigation } from "@shared/hooks/useBackNavigation";
import { ROUTES } from "@constants/routes";

const S = {
  HeaderContainer: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  `,
  NavAction: styled.button`
    background: none;
    border: none;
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
    padding: 0;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
};

const ProductPageHeader = () => {
  const navigate = useNavigate();
  const goBack = useBackNavigation(ROUTES.HOME);

  return (
    <S.HeaderContainer>
      <S.NavAction onClick={goBack}>
        <ArrowLeft size={16} />
        Continue Shopping
      </S.NavAction>
      <S.NavAction onClick={() => navigate(ROUTES.CART)}>
        <ShoppingBag size={16} />
        Cart
      </S.NavAction>
    </S.HeaderContainer>
  );
};

export default ProductPageHeader;


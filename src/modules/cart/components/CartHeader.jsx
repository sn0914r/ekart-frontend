import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@constants/routes";

const S = {
  HeaderContainer: styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
  `,
  BackLink: styled(Link)`
    background: none;
    border: none;
    padding: 0;
    color: var(--text-secondary);
    text-decoration: none;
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
  return (
    <S.HeaderContainer>
      <S.BackLink to={ROUTES.HOME}>
        <ArrowLeft size={16} /> Continue Shopping
      </S.BackLink>
    </S.HeaderContainer>
  );
};

export default CartHeader;

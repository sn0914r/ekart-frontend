import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@constants/routes";

const S = {
  BackLink: styled(Link)`
    background: none;
    border: none;
    color: var(--text-secondary);
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
    margin-bottom: 2rem;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
};

const CheckoutHeader = ({ to = ROUTES.CART }) => {
  return (
    <S.BackLink to={to}>
      <ArrowLeft size={14} /> Back
    </S.BackLink>
  );
};

export default CheckoutHeader;

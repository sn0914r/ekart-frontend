import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import Loader from "@shared/components/Loader";
import AuthPrompt from "@shared/components/AuthPrompt";
import { ROUTES } from "@constants/routes";
import { useCart } from "../hooks";
import {
  CartHeader,
  CartItemList,
  CartSummary,
  CartEmpty,
} from "../components";

const S = {
  PageWrapper: styled.div`
    padding: 2rem 0 4rem;
    min-height: 80vh;
    min-height: 80dvh;
    background-color: var(--bg-primary);

    @media (max-width: 991px) {
      padding: 1.5rem 0 2rem;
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
  ErrorWrapper: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    text-align: center;
  `,
  ErrorMessage: styled.p`
    font-size: 1rem;
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
  `,
  RetryButton: styled.button`
    background: var(--color-black);
    color: var(--color-white);
    border: none;
    padding: 0.75rem 1.75rem;
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.85;
    }
  `,
};

const CartPage = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    isLoading,
    isError,
    error,
    refetch,
    calculateTotal,
    isAuthenticated,
  } = useCart();

  if (isLoading) return <Loader />;

  const subtotal = calculateTotal();
  const shipping = 0;

  const handleCheckout = () => {
    navigate(ROUTES.CHECKOUT.BASE);
  };

  return (
    <S.PageWrapper>
      <div className="container">
        {!isAuthenticated ? (
          <AuthPrompt
            title="Please Login"
            message="You need to be logged in to view your cart."
          />
        ) : isError ? (
          <S.ErrorWrapper>
            <S.ErrorMessage>
              {error?.message || "Failed to load cart. Please try again."}
            </S.ErrorMessage>
            <S.RetryButton onClick={() => refetch()}>Retry</S.RetryButton>
          </S.ErrorWrapper>
        ) : !cartItems || cartItems.length === 0 ? (
          <CartEmpty />
        ) : (
          <>
            <CartHeader />
            <S.PageTitle>Shopping Cart ({cartItems.length})</S.PageTitle>

            <div className="row g-4 g-lg-5">
              <div className="col-12 col-lg-8">
                <CartItemList items={cartItems} />
              </div>

              <div className="col-12 col-lg-4">
                <CartSummary
                  subtotal={subtotal}
                  shipping={shipping}
                  handleCheckout={handleCheckout}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </S.PageWrapper>
  );
};

export default CartPage;

import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { Link } from "react-router-dom";
import Button from "@shared/components/Button";
import { useOrderSuccess } from "../hooks";

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const bounce = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
`;

const checkDraw = keyframes`
  to {
    stroke-dashoffset: 0;
  }
`;

const S = {
  SuccessWrapper: styled.div`
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem 0;
    background-color: var(--bg-primary);

    @media (min-width: 768px) {
      padding: 4rem 0;
    }
  `,
  SuccessCard: styled.div`
    max-width: 600px;
    width: calc(100% - 2rem);
    margin: 0 auto;
    text-align: center;
    padding: 2rem 1.5rem;
    border-radius: 8px;
    background: var(--bg-primary);
    animation: ${fadeInUp} 0.6s ease-out;

    @media (min-width: 768px) {
      padding: 3rem 2rem;
      width: 100%;
    }
  `,
  IconWrapper: styled.div`
    width: 80px;
    height: 80px;
    margin: 0 auto 2rem;
    border-radius: 50%;
    background-color: var(--color-success-bg, #ecfdf5);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-success-text, #059669);
    animation:
      ${scaleIn} 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) both,
      ${bounce} 2s ease-in-out 0.6s infinite;
  `,
  AnimatedIcon: styled.svg`
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
    animation: ${checkDraw} 0.8s ease-out 0.3s forwards;
  `,
  SuccessTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: 2rem;
    margin-bottom: 1rem;
    color: var(--text-primary);
  `,
  SuccessMessage: styled.p`
    font-size: 1rem;
    color: var(--text-secondary);
    margin-bottom: 2rem;
    line-height: 1.6;
  `,
  EmailConfirmation: styled.div`
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--color-subtle-border, #e5e5e5);
    font-size: 0.95rem;
    color: var(--text-secondary);

    strong {
      display: block;
      margin-top: 0.25rem;
      color: var(--text-primary);
      font-weight: 600;
    }
  `,
  OrderDetails: styled.div`
    background-color: var(--color-subtle-bg, #f9fafb);
    padding: 1rem;
    border-radius: 4px;
    margin-bottom: 2rem;
    text-align: left;
    animation: ${fadeInUp} 0.6s ease-out 0.4s both;

    @media (min-width: 768px) {
      padding: 1.5rem;
    }
  `,
  DetailRow: styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--color-subtle-border, #e5e5e5);

    &:last-child {
      border-bottom: none;
    }

    @media (min-width: 576px) {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
  `,
  DetailLabel: styled.span`
    font-size: 0.85rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 600;
  `,
  DetailValue: styled.span`
    font-family: var(--font-sans);
    font-size: 0.9rem;
    color: var(--text-primary);
    font-weight: 500;
    word-break: break-all;

    @media (min-width: 576px) {
      text-align: right;
    }
  `,
  ActionButtons: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 2rem;
    animation: ${fadeInUp} 0.6s ease-out 0.6s both;

    a {
      display: block;
      text-decoration: none;
      width: 100%;
    }

    button {
      width: 100%;
      white-space: nowrap;
    }
  `,
};

const OrderSuccessPage = () => {
  const {
    orderId = null,
    razorpayPaymentId = null,
    totalAmount = null,
    email = null,
  } = useOrderSuccess();

  if (!orderId || !razorpayPaymentId) {
    return null;
  }

  return (
    <S.SuccessWrapper>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <S.SuccessCard>
              <S.IconWrapper>
                <S.AnimatedIcon
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </S.AnimatedIcon>
              </S.IconWrapper>

              <S.SuccessTitle>Order Placed Successfully!</S.SuccessTitle>
              <S.SuccessMessage>
                Thank you for your purchase. Your order has been confirmed and
                will be processed shortly.
              </S.SuccessMessage>

              {email && (
                <S.EmailConfirmation>
                  A confirmation email has been sent to
                  <strong>{email}</strong>
                </S.EmailConfirmation>
              )}

              <S.OrderDetails>
                <S.DetailRow>
                  <S.DetailLabel>Order ID</S.DetailLabel>
                  <S.DetailValue>{orderId}</S.DetailValue>
                </S.DetailRow>
                <S.DetailRow>
                  <S.DetailLabel>Payment ID</S.DetailLabel>
                  <S.DetailValue>{razorpayPaymentId}</S.DetailValue>
                </S.DetailRow>
                <S.DetailRow>
                  <S.DetailLabel>Total Amount</S.DetailLabel>
                  <S.DetailValue>₹{totalAmount?.toLocaleString()}</S.DetailValue>
                </S.DetailRow>
              </S.OrderDetails>

              <S.ActionButtons>
                <Link to="/orders">
                  <Button>View Orders</Button>
                </Link>
                <Link to="/">
                  <Button
                    style={{
                      background: "var(--color-subtle-bg, #f5f5f5)",
                      color: "var(--color-black, #000000)",
                    }}
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </S.ActionButtons>
            </S.SuccessCard>
          </div>
        </div>
      </div>
    </S.SuccessWrapper>
  );
};

export default OrderSuccessPage;


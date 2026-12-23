import React from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { ROUTES } from "@constants/routes";
import { usePaymentWorkflow } from "../hooks";
import { CheckoutHeader, CheckoutSidebar } from "../components";
import { PAYMENT_METHODS } from "../checkout.constants";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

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
  Title: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    text-transform: uppercase;
    letter-spacing: -0.01em;
    color: var(--text-primary);
  `,
  MethodGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1rem;
  `,
  MethodCard: styled.button`
    width: 100%;
    text-align: left;
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    border: 1px solid ${(props) => (props.$selected ? "#000" : "#e0e0e0")};
    border-radius: 8px;
    padding: 1.5rem;
    height: 100%;
    cursor: pointer;
    transition: all 0.2s ease;
    background-color: ${(props) => (props.$selected ? "#fafafa" : "#fff")};
    box-shadow: ${(props) =>
      props.$selected ? "0 4px 12px rgba(0, 0, 0, 0.05)" : "none"};

    &:hover {
      border-color: ${(props) => (props.$selected ? "#000" : "#ccc")};
    }

    &::after {
      content: "✓";
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 24px;
      height: 24px;
      background: #000;
      color: #fff;
      border-radius: 50%;
      display: ${(props) => (props.$selected ? "flex" : "none")};
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }
  `,
  MethodIconWrapper: styled.div`
    color: var(--text-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 0.15rem;
    flex-shrink: 0;
  `,
  MethodName: styled.h4`
    font-family: var(--font-serif);
    font-size: 1.1rem;
    margin: 0 0 0.35rem 0;
    color: var(--text-primary);
  `,
  MethodDescription: styled.p`
    margin: 0;
    color: var(--text-secondary);
    font-size: 0.9rem;
    line-height: 1.5;
  `,
  WaitingSpinner: styled.div`
    width: 56px;
    height: 56px;
    border: 4px solid var(--border-color);
    border-top-color: var(--color-primary);
    border-radius: 50%;
    animation: ${spin} 0.9s linear infinite;
    margin: 0 auto;
  `,
};

const PaymentMethodsPage = () => {
  const {
    selectedMethod,
    setSelectedMethod,
    isProcessing,
    isAwaitingVerification,
    overrideSubtotal,
    overrideTotalItems,
    handleProceed,
  } = usePaymentWorkflow();

  if (isAwaitingVerification) {
    return (
      <S.PageWrapper>
        <div className="container">
          <div
            className="row justify-content-center"
            style={{ minHeight: "60vh", alignItems: "center" }}
          >
            <div className="col-12 col-md-6 text-center">
              <S.WaitingSpinner />
              <S.Title style={{ marginTop: "1.5rem" }}>
                Waiting for payment...
              </S.Title>
              <p
                style={{
                  color: "var(--color-muted)",
                  fontFamily: "var(--font-sans)",
                  marginTop: "0.5rem",
                }}
              >
                Complete your payment in the popup window. This page will update
                automatically when the payment is confirmed.
              </p>
            </div>
          </div>
        </div>
      </S.PageWrapper>
    );
  }

  return (
    <S.PageWrapper>
      <div className="container">
        <CheckoutHeader to={ROUTES.CHECKOUT.BASE} />

        <div className="row g-4 g-lg-5">
          <div className="col-12 col-lg-8">
            <S.Title>Select Payment Method</S.Title>

            <S.MethodGrid>
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                const isSelected = selectedMethod === method.id;
                return (
                  <S.MethodCard
                    key={method.id}
                    type="button"
                    $selected={isSelected}
                    onClick={() => setSelectedMethod(method.id)}
                    aria-pressed={isSelected}
                  >
                    <S.MethodIconWrapper>
                      <Icon size={20} strokeWidth={1.6} />
                    </S.MethodIconWrapper>

                    <div>
                      <S.MethodName>{method.name}</S.MethodName>
                      <S.MethodDescription>
                        {method.description}
                      </S.MethodDescription>
                    </div>
                  </S.MethodCard>
                );
              })}
            </S.MethodGrid>
          </div>

          <div className="col-12 col-lg-4">
            <CheckoutSidebar
              isProcessing={isProcessing}
              canPlaceOrder={!!selectedMethod}
              onClickOverride={handleProceed}
              buttonTextOverride="Proceed to Pay"
              overrideSubtotal={overrideSubtotal}
              overrideTotalItems={overrideTotalItems}
            />
          </div>
        </div>
      </div>
    </S.PageWrapper>
  );
};

export default PaymentMethodsPage;

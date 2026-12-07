import React from "react";
import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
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
  Title: styled.h1`
    font-family: var(--font-serif);
    font-weight: 400;
    letter-spacing: var(--letter-spacing-loose);
    text-transform: uppercase;
    color: var(--text-primary);
    margin-bottom: 3rem;
    font-size: 1.5rem;
  `,
  MethodCard: styled.div`
    background: var(--bg-primary);
    border: var(--border-fine);
    padding: 1.5rem;
    cursor: pointer;
    transition: all 0.2s ease;
    height: 100%;

    &:hover {
      background: var(--color-subtle-bg);
    }

    ${({ $selected }) =>
      $selected &&
      `
      box-shadow: inset 0 0 0 1px var(--color-black);
      background: var(--color-subtle-bg);
    `}
  `,
  MethodIconWrapper: styled.div`
    color: var(--color-black);
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--color-subtle-bg);
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  MethodName: styled.h3`
    margin: 0;
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--text-primary);
  `,
  MethodDescription: styled.p`
    margin: 4px 0 0;
    font-family: var(--font-sans);
    font-size: 0.875rem;
    color: var(--text-secondary);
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
        <CheckoutHeader />

        <div className="row g-4 g-lg-5">
          <div className="col-12 col-lg-8">
            <S.Title>Select Payment Method</S.Title>

            <div className="row g-3">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                return (
                  <div key={method.id} className="col-12">
                    <S.MethodCard
                      $selected={selectedMethod === method.id}
                      onClick={() => setSelectedMethod(method.id)}
                    >
                      <div className="row align-items-center w-100 m-0">
                        <div className="col-auto ps-0">
                          <S.MethodIconWrapper>
                            <Icon size={24} />
                          </S.MethodIconWrapper>
                        </div>
                        <div className="col pe-0">
                          <S.MethodName>{method.name}</S.MethodName>
                          <S.MethodDescription>
                            {method.description}
                          </S.MethodDescription>
                        </div>
                      </div>
                    </S.MethodCard>
                  </div>
                );
              })}
            </div>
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

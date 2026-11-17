import styled from "@emotion/styled";
import { XCircle, CreditCard } from "lucide-react";

const S = {
  HeaderCard: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1.5rem;
    padding-bottom: 1.5rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid var(--color-border-light, #eee);
  `,
  OrderTitleGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  `,
  OrderTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: var(--text-secondary);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    word-break: break-word;
    margin: 0;

    @media (min-width: 768px) {
      font-size: 2rem;
    }
  `,
  OrderIdHighlight: styled.span`
    color: var(--text-primary);
    font-weight: 600;
  `,
  OrderSubtitle: styled.p`
    font-size: 0.85rem;
    color: var(--text-secondary);
    margin: 0;
  `,
  ActionGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;

    @media (min-width: 768px) {
      flex-direction: row;
      width: auto;
    }
  `,
  PrimaryButton: styled.button`
    width: auto;
    padding: 0.5rem 1rem;
    background: var(--color-black);
    color: var(--bg-white);
    border: none;
    font-family: var(--font-sans);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border-radius: 4px;

    &:hover:not(:disabled) {
      background: var(--color-black-hover);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  DangerButton: styled.button`
    width: auto;
    padding: 0.5rem 1rem;
    border: 1px solid var(--color-error);
    background: transparent;
    color: var(--color-error);
    font-family: var(--font-sans);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border-radius: 4px;

    &:hover:not(:disabled) {
      background: var(--color-error);
      color: var(--bg-white);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
};

const OrderHeader = ({
  order,
  setIsCancelModalOpen,
  isUpdatingOrder,
  isPending,
  formatDate,
  handleRetryPayment,
}) => {
  const canRetryPayment =
    (order.paymentStatus === "PENDING" || order.paymentStatus === "FAILED") &&
    order.orderStatus !== "CANCELLED";

  return (
    <S.HeaderCard>
      <S.OrderTitleGroup>
        <S.OrderTitle>
          Order <S.OrderIdHighlight>#{order.orderId || order._id}</S.OrderIdHighlight>
        </S.OrderTitle>
        <S.OrderSubtitle>
          Placed on {formatDate ? formatDate(order.createdAt) : order.createdAt}
        </S.OrderSubtitle>
      </S.OrderTitleGroup>
      {(isPending || canRetryPayment) && (
        <S.ActionGroup>
          {canRetryPayment && (
            <S.PrimaryButton onClick={handleRetryPayment}>
              <CreditCard size={16} />
              Retry Payment
            </S.PrimaryButton>
          )}
          {isPending && (
            <S.DangerButton
              onClick={() => setIsCancelModalOpen(true)}
              disabled={isUpdatingOrder}
            >
              <XCircle size={16} />
              Cancel Order
            </S.DangerButton>
          )}
        </S.ActionGroup>
      )}
    </S.HeaderCard>
  );
};

export default OrderHeader;


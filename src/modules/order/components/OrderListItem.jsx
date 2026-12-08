import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import OrderStatusBadge from "./OrderStatusBadge";
import { formatDate } from "../utils/formatDate";

const S = {
  OrderCard: styled.div`
    display: block;
    border: 1px solid var(--color-subtle-border);
    border-radius: 8px;
    padding: 1.5rem;
    background: var(--bg-primary);
    transition: all 0.2s ease;
    text-decoration: none;
    color: inherit;
    cursor: pointer;

    &:hover {
      border-color: var(--color-black);
      box-shadow: 0 4px 12px var(--color-shadow-soft);
      transform: translateY(-2px);
    }
  `,
  OrderHeader: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--color-divider);
  `,
  OrderId: styled.div`
    font-family: var(--font-sans);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    font-weight: 600;
    flex-shrink: 1;
    min-width: 0;
  `,
  OrderDate: styled.div`
    font-size: 0.85rem;
    color: var(--text-secondary);
    flex-shrink: 0;
    white-space: nowrap;
  `,
  OrderBody: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 1rem;
  `,
  StatusRow: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,
  StatusLabel: styled.span`
    font-size: 0.85rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 600;
  `,
  OrderFooter: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid var(--color-divider);
  `,
  TotalLabel: styled.span`
    font-size: 0.9rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  `,
  TotalAmount: styled.span`
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--text-primary);
  `,
};

const OrderListItem = ({
  orderSearchId,
  createdAt,
  orderStatus,
  paymentStatus,
  subTotal,
  orderId,
}) => {
  const navigate = useNavigate();

  return (
    <S.OrderCard onClick={() => navigate(`/orders/${orderSearchId}`)}>
      <S.OrderHeader>
        <S.OrderId>Order #{orderId}</S.OrderId>
        <S.OrderDate>{formatDate(createdAt, { short: true })}</S.OrderDate>
      </S.OrderHeader>

      <S.OrderBody>
        <S.StatusRow>
          <S.StatusLabel>Order Status</S.StatusLabel>
          <OrderStatusBadge status={orderStatus} />
        </S.StatusRow>
        <S.StatusRow>
          <S.StatusLabel>Payment</S.StatusLabel>
          <OrderStatusBadge status={paymentStatus} />
        </S.StatusRow>
      </S.OrderBody>

      <S.OrderFooter>
        <S.TotalLabel>Total</S.TotalLabel>
        <S.TotalAmount>Rs {subTotal?.toLocaleString()}</S.TotalAmount>
      </S.OrderFooter>
    </S.OrderCard>
  );
};

export default OrderListItem;

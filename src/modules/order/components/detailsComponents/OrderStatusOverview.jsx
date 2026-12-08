import styled from "@emotion/styled";
import { Package, MapPin, CreditCard } from "lucide-react";
import OrderStatusBadge from "../OrderStatusBadge";

const S = {
  StatGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
  `,
  StatCard: styled.div`
    background: var(--bg-primary, #ffffff);
    border: 1px solid var(--color-border-light, #eee);
    border-radius: 6px;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
  `,
  StatCardLabel: styled.div`
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  `,
  StatCardDescription: styled.div`
    font-size: 0.7rem;
    color: var(--text-secondary);
    opacity: 0.8;
    margin-top: 0.25rem;
  `,
};

const OrderStatusOverview = ({ order, formatDate }) => {
  const getTimelineItem = (type, status) => {
    return order.timeline?.find(
      (t) => t.type === type && t.status === status
    );
  };

  const orderStep = getTimelineItem("ORDER", order.orderStatus);
  const shippingStep = getTimelineItem("SHIPPING", order.shippingStatus);
  const paymentStep = getTimelineItem("PAYMENT", order.paymentStatus);

  const formatDescription = (step) => {
    if (!step) return null;
    return `${step.label} on ${formatDate ? formatDate(step.at) : step.at}`;
  };

  return (
    <S.StatGrid>
      <S.StatCard>
        <S.StatCardLabel>
          <Package size={14} /> Order Status
        </S.StatCardLabel>
        <div>
          <OrderStatusBadge status={order.orderStatus} size="small" />
          {orderStep && (
            <S.StatCardDescription>
              {formatDescription(orderStep)}
            </S.StatCardDescription>
          )}
        </div>
      </S.StatCard>

      <S.StatCard>
        <S.StatCardLabel>
          <MapPin size={14} /> Shipping Status
        </S.StatCardLabel>
        <div>
          <OrderStatusBadge status={order.shippingStatus} size="small" />
          {shippingStep && (
            <S.StatCardDescription>
              {shippingStep.status === "PENDING"
                ? shippingStep.label
                : formatDescription(shippingStep)}
            </S.StatCardDescription>
          )}
        </div>
      </S.StatCard>

      <S.StatCard>
        <S.StatCardLabel>
          <CreditCard size={14} /> Payment Status
        </S.StatCardLabel>
        <div>
          <OrderStatusBadge status={order.paymentStatus} size="small" />
          {paymentStep && (
            <S.StatCardDescription>
              {formatDescription(paymentStep)}
            </S.StatCardDescription>
          )}
        </div>
      </S.StatCard>
    </S.StatGrid>
  );
};

export default OrderStatusOverview;


import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@constants/routes";
import OrderStatusBadge from "@modules/order/components/OrderStatusBadge";

const S = {
  SectionWrapper: styled.div`
    width: 100%;
    text-align: left;
  `,
  SectionHeader: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-bottom: 0.75rem;
    margin-bottom: 1.25rem;
    border-bottom: 1px solid var(--color-border-light);
  `,
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.4rem;
    font-weight: 500;
    text-transform: uppercase;
    color: var(--text-primary);
    margin: 0;
    letter-spacing: var(--letter-spacing-tight);
  `,
  ViewAllLink: styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-family: var(--font-sans);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose);
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 600;
    opacity: 0.7;
    transition: opacity 0.2s ease, color 0.2s ease;

    &:hover {
      opacity: 1;
      color: var(--text-primary);
    }
  `,
  OrdersList: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  `,
  OrderRow: styled(Link)`
    display: grid;
    grid-template-columns: 1.4fr 1.5fr auto;
    align-items: center;
    gap: 1.25rem;
    padding: 1.15rem 1.35rem;
    background: var(--bg-primary);
    border: 1px solid var(--color-border-light);
    border-radius: 4px;
    text-decoration: none;
    color: inherit;
    transition: border-color 0.2s ease, background-color 0.2s ease;

    &:hover {
      border-color: var(--color-subtle-border);
      background-color: var(--color-subtle-bg);
    }

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 0.85rem;
      padding: 1.15rem;
    }
  `,
  OrderIdentity: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  `,
  OrderId: styled.span`
    font-family: var(--font-sans);
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--text-primary);
  `,
  OrderMeta: styled.span`
    font-family: var(--font-sans);
    font-size: 0.78rem;
    color: var(--text-secondary);
    opacity: 0.65;
  `,
  StatusGroup: styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  `,
  OrderTotalCol: styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 1.25rem;

    @media (max-width: 768px) {
      justify-content: space-between;
      padding-top: 0.75rem;
      border-top: 1px solid var(--color-border-light);
    }
  `,
  TotalAmount: styled.span`
    font-family: var(--font-serif);
    font-size: 1.2rem;
    font-weight: 500;
    color: var(--text-primary);
    white-space: nowrap;
  `,
  ViewArrow: styled.span`
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-family: var(--font-sans);
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    opacity: 0.7;
  `,
  EmptyCard: styled.div`
    text-align: center;
    padding: 3rem 1.5rem;
    border: 1px solid var(--color-border-light);
    border-radius: 4px;
    background-color: var(--color-subtle-bg);
    font-size: 0.9rem;

    p {
      margin-bottom: 1.25rem;
      color: var(--text-secondary);
      opacity: 0.75;
    }

    a {
      display: inline-block;
      padding: 0.75rem 1.5rem;
      background-color: var(--color-black);
      color: var(--bg-white);
      text-decoration: none;
      text-transform: uppercase;
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      font-weight: 600;
    }
  `,
};

const formatDate = (isoDate) => {
  if (!isoDate) return "";
  try {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return isoDate;
  }
};

const RecentOrders = ({ orders = [] }) => {
  return (
    <S.SectionWrapper>
      <S.SectionHeader>
        <S.SectionTitle>Recent Orders</S.SectionTitle>
        <S.ViewAllLink to={ROUTES.ORDERS.LIST}>
          View All
          <ArrowRight size={13} />
        </S.ViewAllLink>
      </S.SectionHeader>

      {!orders || orders.length === 0 ? (
        <S.EmptyCard>
          <p>You haven't placed any orders yet.</p>
          <Link to={ROUTES.HOME}>Start Shopping</Link>
        </S.EmptyCard>
      ) : (
        <S.OrdersList>
          {orders.map((order) => {
            const orderTargetId = order.id || order._id || order.orderId;
            const items = order.itemsCount || 1;
            const shortId =
              order.orderId ||
              orderTargetId.substring(orderTargetId.length - 6).toUpperCase();

            return (
              <S.OrderRow
                key={orderTargetId}
                to={ROUTES.ORDERS.VIEW(orderTargetId)}
              >
                <S.OrderIdentity>
                  <S.OrderId>Order #{shortId}</S.OrderId>
                  <S.OrderMeta>
                    {formatDate(order.createdAt)} · {items}{" "}
                    {items === 1 ? "Item" : "Items"}
                  </S.OrderMeta>
                </S.OrderIdentity>

                <S.StatusGroup>
                  <OrderStatusBadge status={order.orderStatus} />
                  <OrderStatusBadge status={order.paymentStatus} />
                </S.StatusGroup>

                <S.OrderTotalCol>
                  <S.TotalAmount>
                    ₹{Number(order.subTotal || 0).toLocaleString()}
                  </S.TotalAmount>
                  <S.ViewArrow>
                    Details <ArrowRight size={14} />
                  </S.ViewArrow>
                </S.OrderTotalCol>
              </S.OrderRow>
            );
          })}
        </S.OrdersList>
      )}
    </S.SectionWrapper>
  );
};

export default RecentOrders;

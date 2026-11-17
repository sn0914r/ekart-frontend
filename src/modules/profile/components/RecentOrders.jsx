import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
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
    align-items: center;
    margin-bottom: 1.25rem;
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
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose);
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 600;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
  OrdersGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  `,
  CardWrapper: styled.div`
    background: var(--bg-primary, #ffffff);
    border: 1px solid var(--color-border-light, #e5e5e5);
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
    transition:
      box-shadow 0.2s ease,
      transform 0.2s ease;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      transform: translateY(-1px);
    }
  `,
  CardContent: styled.div`
    padding: 1rem 1.25rem;
    flex: 1;
  `,
  CardHeader: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  `,
  OrderId: styled.span`
    font-family: var(--font-sans);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--text-primary);
  `,
  OrderDate: styled.span`
    font-family: var(--font-sans);
    font-size: 0.75rem;
    color: var(--text-secondary);
  `,
  Divider: styled.div`
    height: 1px;
    background-color: var(--color-border-light, #e5e5e5);
    width: 100%;
  `,
  StatusRow: styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 0.75rem 0;
  `,
  StatusGroup: styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  `,
  StatusLabel: styled.span`
    font-family: var(--font-sans);
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 700;
    color: var(--text-primary);
  `,
  TotalRow: styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 0;
  `,
  ItemCount: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.85rem;
    color: var(--text-primary);
    font-weight: 500;
  `,
  TotalPriceBox: styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.15rem;
  `,
  TotalLabel: styled.span`
    font-family: var(--font-sans);
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    color: var(--text-secondary);
  `,
  TotalAmount: styled.span`
    font-family: var(--font-serif);
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-primary);
  `,
  FooterLink: styled(Link)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1.25rem;
    background-color: var(--bg-primary, #ffffff);
    text-decoration: none;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-primary);
    transition: background-color 0.2s ease;

    &:hover {
      background-color: var(--color-subtle-bg, #f9fafb);
    }
  `,
  EmptyCard: styled.div`
    text-align: center;
    padding: 3rem 1.5rem;
    border: 1px dashed var(--color-border-light, #eeeeee);
    border-radius: 8px;
    background-color: var(--color-subtle-bg, #f9f9f9);
    color: var(--text-secondary);
    font-size: 0.9rem;

    p {
      margin-bottom: 1rem;
      color: var(--text-secondary);
    }

    a {
      color: var(--color-black);
      text-decoration: underline;
      text-transform: uppercase;
      font-size: 0.8rem;
      letter-spacing: 0.1em;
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
          View all orders
          <ArrowRight size={13} />
        </S.ViewAllLink>
      </S.SectionHeader>

      {!orders || orders.length === 0 ? (
        <S.EmptyCard>
          <p>You haven't placed any orders yet.</p>
          <Link to={ROUTES.HOME}>Start Shopping</Link>
        </S.EmptyCard>
      ) : (
        <S.OrdersGrid>
          {orders.map((order) => {
            const orderTargetId = order.id || order._id || order.orderId;
            const items = order.itemsCount || 1;

            return (
              <S.CardWrapper key={orderTargetId}>
                <S.CardContent>
                  <S.CardHeader>
                    <S.OrderId>
                      Order #
                      {order.orderId ||
                        orderTargetId
                          .substring(orderTargetId.length - 6)
                          .toUpperCase()}
                    </S.OrderId>
                    <S.OrderDate>{formatDate(order.createdAt)}</S.OrderDate>
                  </S.CardHeader>

                  <S.Divider />

                  <S.StatusRow>
                    <S.StatusGroup>
                      <S.StatusLabel>Status</S.StatusLabel>
                      <OrderStatusBadge status={order.orderStatus} />
                    </S.StatusGroup>
                    <S.StatusGroup>
                      <S.StatusLabel>Payment</S.StatusLabel>
                      <OrderStatusBadge status={order.paymentStatus} />
                    </S.StatusGroup>
                  </S.StatusRow>

                  <S.Divider />

                  <S.TotalRow>
                    <S.ItemCount>
                      <ShoppingBag size={16} strokeWidth={1.5} />
                      {items} {items === 1 ? "Item" : "Items"}
                    </S.ItemCount>
                    <S.TotalPriceBox>
                      <S.TotalLabel>Total</S.TotalLabel>
                      <S.TotalAmount>
                        ₹{Number(order.subTotal || 0).toLocaleString()}
                      </S.TotalAmount>
                    </S.TotalPriceBox>
                  </S.TotalRow>
                </S.CardContent>

                <S.Divider />

                <S.FooterLink to={ROUTES.ORDERS.VIEW(orderTargetId)}>
                  <span>View Order Details</span>
                  <ArrowRight size={15} />
                </S.FooterLink>
              </S.CardWrapper>
            );
          })}
        </S.OrdersGrid>
      )}
    </S.SectionWrapper>
  );
};

export default RecentOrders;

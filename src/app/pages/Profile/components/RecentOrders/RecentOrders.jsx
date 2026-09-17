import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@constants/routes";
import OrderStatusBadge from "@features/order/components/OrderStatusBadge";
import * as S from "./RecentOrders.styles";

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
                      Order #{order.orderId || orderTargetId.substring(orderTargetId.length - 6).toUpperCase()}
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
                        Rs {Number(order.subTotal || 0).toLocaleString()}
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

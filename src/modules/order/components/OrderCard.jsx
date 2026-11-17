import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
import OrderStatusBadge from "./OrderStatusBadge";

const S = {
  CardWrapper: styled.div`
    background: var(--bg-primary, #ffffff);
    border: 1px solid var(--color-border-light, #e5e5e5);
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
    transition: box-shadow 0.2s ease;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    }
  `,
  CardContent: styled.div`
    padding: 1rem;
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
  ImageRow: styled.div`
    display: flex;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    overflow-x: auto;
    padding-bottom: 0.25rem;

    &::-webkit-scrollbar {
      display: none;
    }
    -ms-overflow-style: none;
    scrollbar-width: none;
  `,
  ImageBox: styled.div`
    width: 48px;
    height: 48px;
    border-radius: 6px;
    background-color: var(--color-subtle-bg, #f5f5f5);
    overflow: hidden;
    flex-shrink: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,
  MoreBadge: styled.div`
    width: 48px;
    height: 48px;
    border-radius: 6px;
    background-color: var(--color-subtle-bg, #f5f5f5);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--text-secondary);
    flex-shrink: 0;
  `,
  Divider: styled.div`
    height: 1px;
    background-color: var(--color-border-light, #e5e5e5);
    width: 100%;
    margin: ${(props) => props.$margin || "0"};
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
    gap: 0.5rem;
    padding: 0.75rem 1rem;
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
};

const OrderCard = ({ order }) => {
  if (!order) return null;

  const date = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  const orderTargetId = order._id || order.id || order.orderId;
  const displayOrderId =
    order.orderId ||
    (orderTargetId
      ? `#EK-${orderTargetId.substring(orderTargetId.length - 6).toUpperCase()}`
      : "Order");

  const itemsList = order.orderSnapshot || order.items || [];
  const totalItems =
    order.itemsCount ||
    (itemsList.length > 0
      ? itemsList.reduce((total, item) => total + (item.quantity || 1), 0)
      : 1);

  const images = itemsList
    .map((item) => item.imageUrl || item.image)
    .filter(Boolean);
  const displayImages = images.slice(0, 3);
  const remainingImages = Math.max(0, images.length - 3);

  const totalAmount = order.totalAmount ?? order.subTotal ?? order.total ?? 0;

  return (
    <S.CardWrapper>
      <S.CardContent>
        <S.CardHeader>
          <S.OrderId>{displayOrderId}</S.OrderId>
          <S.OrderDate>{date}</S.OrderDate>
        </S.CardHeader>

        {displayImages.length > 0 && (
          <S.ImageRow>
            {displayImages.map((url, index) => (
              <S.ImageBox key={index}>
                <img src={url} alt={`Product ${index + 1}`} />
              </S.ImageBox>
            ))}
            {remainingImages > 0 && (
              <S.MoreBadge>+{remainingImages}</S.MoreBadge>
            )}
          </S.ImageRow>
        )}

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
            <ShoppingBag size={14} />
            <span>
              {totalItems} {totalItems === 1 ? "Item" : "Items"}
            </span>
          </S.ItemCount>
          <S.TotalPriceBox>
            <S.TotalLabel>Total Amount</S.TotalLabel>
            <S.TotalAmount>₹{totalAmount.toLocaleString()}</S.TotalAmount>
          </S.TotalPriceBox>
        </S.TotalRow>
      </S.CardContent>

      <S.FooterLink to={`/orders/${orderTargetId}`}>
        <span>View Order Details</span>
        <ArrowRight size={14} />
      </S.FooterLink>
    </S.CardWrapper>
  );
};

export default OrderCard;

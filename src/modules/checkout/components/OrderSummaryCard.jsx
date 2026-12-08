import styled from "@emotion/styled";
import { useCart } from "@modules/cart/hooks";

const S = {
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  `,
  OrderSummaryCardWrapper: styled.div`
    background: var(--color-subtle-bg, #f9f9f9);
    padding: 2rem;
    border-radius: 4px;
    border: 1px solid var(--color-border-light, #eee);
  `,
  SummaryRow: styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    font-family: var(--font-sans);
    font-size: ${(props) => (props.$total ? "1.2rem" : "0.95rem")};
    color: ${(props) =>
      props.$total ? "var(--color-black, #000)" : "var(--text-secondary)"};
    font-weight: ${(props) => (props.$total ? "700" : "400")};
    border-top: ${(props) =>
      props.$total ? "1px solid var(--color-border-light, #ddd)" : "none"};
    padding-top: ${(props) => (props.$total ? "1rem" : "0")};
    margin-top: ${(props) => (props.$total ? "1rem" : "0")};
  `,
  FreeBadge: styled.span`
    color: var(--color-success, #16a34a);
    font-weight: 600;
  `,
};

const OrderSummaryCard = ({ overrideTotalItems, overrideSubtotal }) => {
  const { calculateTotal, totalCartItemsCount } = useCart();
  const SHIPPING_FEE = 0;

  const subtotal =
    overrideSubtotal !== undefined ? overrideSubtotal : calculateTotal();
  const itemsCount =
    overrideTotalItems !== undefined
      ? overrideTotalItems
      : totalCartItemsCount();
  const totalAmount = subtotal + SHIPPING_FEE;

  return (
    <S.OrderSummaryCardWrapper>
      <S.SectionTitle>Order Summary</S.SectionTitle>

      <S.SummaryRow>
        <span>Total Items</span>
        <span>{itemsCount.toLocaleString()}</span>
      </S.SummaryRow>

      <S.SummaryRow>
        <span>Subtotal</span>
        <span>₹{subtotal.toLocaleString()}</span>
      </S.SummaryRow>

      <S.SummaryRow>
        <span>Shipping</span>
        {SHIPPING_FEE === 0 ? (
          <S.FreeBadge>Free</S.FreeBadge>
        ) : (
          <span>₹{SHIPPING_FEE.toLocaleString()}</span>
        )}
      </S.SummaryRow>

      <S.SummaryRow $total>
        <span>Total Amount</span>
        <span>₹{totalAmount.toLocaleString()}</span>
      </S.SummaryRow>
    </S.OrderSummaryCardWrapper>
  );
};

export default OrderSummaryCard;

import styled from "@emotion/styled";
import { Receipt } from "lucide-react";

const S = {
  ContentCard: styled.div`
    background: var(--color-subtle-bg, #f9f9f9);
    border: 1px solid var(--color-border-light, #eee);
    border-radius: 4px;
    padding: 2rem;
    margin-bottom: 2rem;
  `,
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--color-border-light, #eee);
    padding-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;

    @media (min-width: 768px) {
      font-size: 1.5rem;
    }
  `,
  TitleGroup: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 1;
    min-width: 200px;
  `,
  TitleIcon: styled.span`
    color: var(--text-primary);
    display: flex;
  `,
  SummaryRow: styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    font-family: var(--font-sans);
    color: ${(props) =>
      props.$isTotal ? "var(--color-black)" : "var(--text-secondary)"};
    font-weight: ${(props) => (props.$isTotal ? "700" : "400")};
    font-size: ${(props) => (props.$isTotal ? "1.2rem" : "0.95rem")};
    border-top: ${(props) =>
      props.$isTotal ? "1px solid var(--color-border-light, #ddd)" : "none"};
    padding-top: ${(props) => (props.$isTotal ? "1rem" : "0")};
    margin-top: ${(props) => (props.$isTotal ? "1rem" : "0")};
  `,
  SummaryLabel: styled.span`
    color: inherit;
    font-size: inherit;
    font-weight: inherit;
  `,
  SummaryValue: styled.span`
    color: inherit;
    font-weight: inherit;
    font-size: inherit;
  `,
};

const OrderSummary = ({ subTotal, shippingFee = 0 }) => {
  return (
    <S.ContentCard>
      <S.SectionTitle>
        <S.TitleGroup>
          <S.TitleIcon>
            <Receipt size={24} />
          </S.TitleIcon>
          Order Summary
        </S.TitleGroup>
      </S.SectionTitle>

      <S.SummaryRow>
        <S.SummaryLabel>Subtotal</S.SummaryLabel>
        <S.SummaryValue>Rs {subTotal?.toLocaleString()}</S.SummaryValue>
      </S.SummaryRow>

      <S.SummaryRow>
        <S.SummaryLabel>Shipping</S.SummaryLabel>
        <S.SummaryValue
          style={{
            color: shippingFee === 0 ? "var(--color-success)" : "inherit",
          }}
        >
          {shippingFee === 0 ? "Free" : `Rs ${shippingFee}`}
        </S.SummaryValue>
      </S.SummaryRow>

      <S.SummaryRow $isTotal>
        <S.SummaryLabel>Total</S.SummaryLabel>
        <S.SummaryValue>
          Rs {(subTotal + shippingFee)?.toLocaleString()}
        </S.SummaryValue>
      </S.SummaryRow>
    </S.ContentCard>
  );
};

export default OrderSummary;


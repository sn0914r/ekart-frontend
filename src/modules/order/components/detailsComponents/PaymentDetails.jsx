import { useState } from "react";
import styled from "@emotion/styled";
import { CreditCard, Copy, Check, RotateCcw } from "lucide-react";
import OrderStatusBadge from "../OrderStatusBadge";
import { useGetOrderRefundsQuery } from "../../order.query";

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
  InfoBlockRow: styled.div`
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.5rem;

    &:last-child {
      margin-bottom: 0;
    }
  `,
  InfoTextGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    width: 100%;
  `,
  InfoLabel: styled.div`
    font-size: 0.85rem;
    color: var(--text-secondary);
  `,
  InfoValue: styled.div`
    font-size: 0.95rem;
    color: var(--text-primary);
    line-height: 1.6;
    text-transform: capitalize;
  `,
  MonospaceRow: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.85rem;
    color: var(--text-secondary);
    word-break: break-all;
  `,
  CopyButton: styled.button`
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.25rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${(props) =>
      props.$isCopied
        ? "var(--color-success-text, #065f46)"
        : "var(--text-secondary)"};
    border-radius: 4px;
    transition: all 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
  RefundSection: styled.div`
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px dashed var(--color-border-light, #eee);
  `,
  RefundSectionHeader: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-serif);
    font-size: 1.1rem;
    color: var(--text-primary);
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  `,
  RefundCard: styled.div`
    background: var(--bg-primary, #ffffff);
    border: 1px solid var(--color-border-light, #eee);
    border-radius: 4px;
    padding: 1rem;
    margin-bottom: 0.75rem;

    &:last-child {
      margin-bottom: 0;
    }
  `,
  RefundHeaderRow: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  `,
  RefundAmount: styled.span`
    font-weight: 700;
    color: var(--text-primary);
    font-size: 1rem;
  `,
  RefundMetaRow: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.85rem;
    color: var(--text-secondary);
  `,
};

const formatRefundDate = (iso) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

const PaymentDetails = ({ paymentDetails, orderId, paymentStatus }) => {
  const [copiedKey, setCopiedKey] = useState(null);

  const isRefundStatus =
    paymentStatus === "REFUNDED" ||
    paymentStatus === "PARTIALLY_REFUNDED" ||
    paymentStatus === "PARTIALLY REFUNDED" ||
    paymentStatus === "REFUND PENDING" ||
    paymentStatus === "REFUND_PENDING" ||
    Boolean(paymentDetails?.refunds?.length);

  const { data: refundResponse } = useGetOrderRefundsQuery(orderId, {
    enabled: Boolean(orderId && isRefundStatus),
  });

  const refunds =
    refundResponse?.data?.refunds || paymentDetails?.refunds || [];

  if (!paymentDetails && refunds.length === 0) return null;

  const handleCopy = (text, key) => {
    if (text) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <S.ContentCard>
      <S.SectionTitle>
        <S.TitleGroup>
          <S.TitleIcon>
            <CreditCard size={24} />
          </S.TitleIcon>
          Payment Details
        </S.TitleGroup>
      </S.SectionTitle>

      {paymentDetails && (
        <>
          <S.InfoBlockRow>
            <S.InfoTextGroup>
              <S.InfoLabel>Payment Method</S.InfoLabel>
              <S.InfoValue>
                {paymentDetails.paymentMethod || "N/A"}
              </S.InfoValue>
            </S.InfoTextGroup>
          </S.InfoBlockRow>

          {paymentDetails.gateway && (
            <S.InfoBlockRow>
              <S.InfoTextGroup>
                <S.InfoLabel>Payment Gateway</S.InfoLabel>
                <S.InfoValue>{paymentDetails.gateway}</S.InfoValue>
              </S.InfoTextGroup>
            </S.InfoBlockRow>
          )}

          {paymentDetails.poePaymentId && (
            <S.InfoBlockRow>
              <S.InfoTextGroup>
                <S.InfoLabel>Transaction ID</S.InfoLabel>
                <S.MonospaceRow>
                  <span>{paymentDetails.poePaymentId}</span>
                  <S.CopyButton
                    $isCopied={copiedKey === "transaction"}
                    onClick={() =>
                      handleCopy(paymentDetails.poePaymentId, "transaction")
                    }
                    title="Copy Transaction ID"
                  >
                    {copiedKey === "transaction" ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}
                  </S.CopyButton>
                </S.MonospaceRow>
              </S.InfoTextGroup>
            </S.InfoBlockRow>
          )}
        </>
      )}

      {refunds.length > 0 && (
        <S.RefundSection>
          <S.RefundSectionHeader>
            <RotateCcw size={18} />
            Refund Information
          </S.RefundSectionHeader>

          {refunds.map((refund, idx) => {
            const refundKey = refund.refundId || `refund-${idx}`;
            const refId = refund.gatewayRefundId || refund.refundId;

            return (
              <S.RefundCard key={refundKey}>
                <S.RefundHeaderRow>
                  <S.RefundAmount>
                    Rs {refund.amountInRupees?.toLocaleString() || "0"}
                  </S.RefundAmount>
                  <OrderStatusBadge
                    status={refund.status || "processed"}
                    size="small"
                  />
                </S.RefundHeaderRow>

                <S.RefundMetaRow>
                  {refId && (
                    <S.MonospaceRow>
                      <span>Refund ID: {refId}</span>
                      <S.CopyButton
                        $isCopied={copiedKey === refundKey}
                        onClick={() => handleCopy(refId, refundKey)}
                        title="Copy Refund ID"
                      >
                        {copiedKey === refundKey ? (
                          <Check size={12} />
                        ) : (
                          <Copy size={12} />
                        )}
                      </S.CopyButton>
                    </S.MonospaceRow>
                  )}

                  {refund.reason && <div>Reason: {refund.reason}</div>}

                  {refund.createdAt && (
                    <div>Processed: {formatRefundDate(refund.createdAt)}</div>
                  )}
                </S.RefundMetaRow>
              </S.RefundCard>
            );
          })}
        </S.RefundSection>
      )}
    </S.ContentCard>
  );
};

export default PaymentDetails;


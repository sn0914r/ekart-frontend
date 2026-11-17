import styled from "@emotion/styled";
import Modal from "@shared/components/Modal";

const S = {
  ModalTitle: styled.div`
    font-family: var(--font-serif);
    font-size: 1.2rem;
    letter-spacing: 0.05em;
    color: var(--text-primary);
  `,
  ModalBody: styled.div`
    padding: 0.5rem 0 1.25rem 0;
  `,
  OrderHeader: styled.div`
    margin-bottom: 1.25rem;
  `,
  OrderTitle: styled.h4`
    margin: 0 0 0.25rem 0;
    font-size: 1.1rem;
    color: var(--text-primary);
    font-family: var(--font-sans);
  `,
  OrderMeta: styled.div`
    font-size: 0.95rem;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  `,
  OrderTotal: styled.span`
    font-weight: 600;
    color: var(--text-primary);
  `,
  RefundNotice: styled.div`
    padding: 0.75rem 1rem;
    background-color: var(--color-success-bg, #d1fae5);
    color: var(--color-success-text, #065f46);
    border: 1px solid var(--color-success-border, #a7f3d0);
    border-radius: 4px;
    font-size: 0.85rem;
    line-height: 1.5;
    margin-bottom: 1rem;
  `,
  WarningText: styled.p`
    margin: 0;
    color: var(--text-primary);
    font-size: 0.95rem;
    line-height: 1.6;
  `,
  IrreversibleAlert: styled.span`
    color: var(--color-error, #dc2626);
    margin-top: 0.5rem;
    display: inline-block;
    font-weight: 500;
  `,
  FooterRow: styled.div`
    display: flex;
    gap: 1rem;
    width: 100%;
    justify-content: flex-end;
  `,
  KeepButton: styled.button`
    padding: 0.6rem 1.5rem;
    background: transparent;
    border: 1px solid var(--color-border-dark, #000000);
    color: var(--text-primary, #000000);
    border-radius: 4px;
    font-family: var(--font-sans);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      background: var(--color-subtle-bg, #f5f5f5);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  CancelButton: styled.button`
    padding: 0.6rem 1.5rem;
    background: var(--color-error, #dc2626);
    border: 1px solid var(--color-error, #dc2626);
    color: var(--bg-white, #ffffff);
    border-radius: 4px;
    font-family: var(--font-sans);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    transition: opacity 0.2s ease;

    &:hover:not(:disabled) {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
};

const CancelOrderModal = ({
  isOpen,
  onClose,
  isUpdatingOrder,
  executeCancel,
  order,
  itemCount,
  totalAmount,
}) => {
  const cancelModalFooter = (
    <S.FooterRow>
      <S.KeepButton onClick={onClose} disabled={isUpdatingOrder}>
        Keep Order
      </S.KeepButton>
      <S.CancelButton onClick={executeCancel} disabled={isUpdatingOrder}>
        {isUpdatingOrder ? "Canceling..." : "Cancel Order"}
      </S.CancelButton>
    </S.FooterRow>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => !isUpdatingOrder && onClose()}
      title={<S.ModalTitle>CANCEL ORDER</S.ModalTitle>}
      maxWidth="500px"
      footer={cancelModalFooter}
      hideCloseButton={true}
    >
      <S.ModalBody>
        {order && (
          <S.OrderHeader>
            <S.OrderTitle>Order #{order.orderId || order._id}</S.OrderTitle>
            <S.OrderMeta>
              <span>
                {itemCount} item{itemCount !== 1 ? "s" : ""}
              </span>
              <span>•</span>
              <S.OrderTotal>₹{totalAmount?.toLocaleString()}</S.OrderTotal>
            </S.OrderMeta>
          </S.OrderHeader>
        )}

        {order?.paymentStatus === "PAID" && (
          <S.RefundNotice>
            <strong>Automatic Refund:</strong> Since payment was completed, a
            full refund of ₹{totalAmount?.toLocaleString()} will be
            automatically processed to your original payment method.
          </S.RefundNotice>
        )}

        <S.WarningText>
          Are you sure you want to cancel this order?
          <br />
          <S.IrreversibleAlert>
            This action cannot be undone.
          </S.IrreversibleAlert>
        </S.WarningText>
      </S.ModalBody>
    </Modal>
  );
};

export default CancelOrderModal;

import styled from "@emotion/styled";
import { Minus, Plus, Trash2 } from "lucide-react";

const S = {
  ItemWrapper: styled.div`
    display: flex;
    padding: 1.5rem 0;
    border-bottom: 1px solid var(--color-overlay);
    background: var(--bg-primary);
    gap: 1.5rem;

    &:last-child {
      border-bottom: none;
    }

    @media (max-width: 576px) {
      gap: 1rem;
    }
  `,
  ItemImage: styled.div`
    width: 100px;
    height: 120px;
    flex-shrink: 0;
    background-color: var(--color-subtle-bg);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    @media (max-width: 576px) {
      width: 80px;
      height: 100px;
    }
  `,
  ItemInfo: styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  `,
  ItemHeader: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    margin-bottom: 0.5rem;
  `,
  ItemName: styled.h3`
    font-family: var(--font-serif);
    font-size: 1.1rem;
    color: var(--text-primary);
    margin: 0;
    padding-right: 1rem;

    @media (max-width: 576px) {
      font-size: 1rem;
    }
  `,
  VariantContainer: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-top: 0.5rem;
  `,
  VariantText: styled.span`
    font-family: var(--font-sans);
    font-size: 0.85rem;
    color: var(--text-secondary);
    text-transform: capitalize;
  `,
  ItemPrice: styled.div`
    font-family: var(--font-sans);
    font-weight: 600;
    font-size: 1rem;
    color: var(--text-primary);
  `,
  Controls: styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
  `,
  QtyBox: styled.div`
    display: flex;
    align-items: center;
    border: 1px solid var(--color-overlay);
  `,
  QtyBtn: styled.button`
    background: none;
    border: none;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--text-primary);
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      background-color: var(--color-shadow-soft);
    }

    &:disabled {
      color: var(--color-muted);
      cursor: not-allowed;
      opacity: 0.5;
    }
  `,
  QtyValue: styled.span`
    font-family: var(--font-sans);
    font-size: 0.9rem;
    width: 32px;
    text-align: center;
  `,
  RemoveBtn: styled.button`
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.2s ease;
    padding: 0.5rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover:not(:disabled) {
      color: var(--color-error, #ef4444);
      background-color: rgba(239, 68, 68, 0.1);
      transform: scale(1.05);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
};

const CartItem = ({
  item,
  increaseQty,
  decreaseQty,
  removeFromCart,
  isMutating = false,
}) => {
  return (
    <S.ItemWrapper>
      <S.ItemImage>
        <img
          src={
            item.thumbnail ||
            `https://placehold.co/600x800/f5f5f5/1a1a1a?text=${item.name}`
          }
          alt={item.name}
        />
      </S.ItemImage>
      <S.ItemInfo>
        <S.ItemHeader>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <S.ItemName>{item.name}</S.ItemName>
            {(item.size || item.color) && (
              <S.VariantContainer>
                {item.size && <S.VariantText>Size: {item.size}</S.VariantText>}
                {item.color && (
                  <S.VariantText>Color: {item.color}</S.VariantText>
                )}
              </S.VariantContainer>
            )}
            <S.ItemPrice style={{ marginTop: "1rem" }}>
              ₨ {item.price?.toLocaleString()}
            </S.ItemPrice>
          </div>
        </S.ItemHeader>

        <S.Controls>
          <S.QtyBox>
            <S.QtyBtn
              onClick={() => decreaseQty(item.productId)}
              disabled={isMutating || item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </S.QtyBtn>
            <S.QtyValue>{item.quantity}</S.QtyValue>
            <S.QtyBtn
              onClick={() => increaseQty(item.productId)}
              disabled={isMutating || item.quantity >= (item.stock || 99)}
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </S.QtyBtn>
          </S.QtyBox>
          <S.RemoveBtn
            onClick={() => removeFromCart(item.productId)}
            disabled={isMutating}
            aria-label="Remove item"
          >
            <Trash2 size={20} strokeWidth={1.5} />
          </S.RemoveBtn>
        </S.Controls>
      </S.ItemInfo>
    </S.ItemWrapper>
  );
};

export default CartItem;

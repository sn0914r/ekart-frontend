import styled from "@emotion/styled";
import { Package } from "lucide-react";

const S = {
  ContentCard: styled.div`
    background: var(--color-subtle-bg, #f9f9f9);
    border: 1px solid var(--color-border-light, #eee);
    border-radius: 4px;
    padding: 1.25rem 1.5rem;
    margin-bottom: 2rem;
  `,
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.25rem;
    margin-bottom: 1rem;
    padding-bottom: 0.75rem;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--color-border-light, #eee);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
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
  ItemsListWrapper: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  `,
  ItemRowCard: styled.div`
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--color-border-light, #eee);

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    @media (min-width: 768px) {
      align-items: center;
    }
  `,
  ItemImage: styled.img`
    width: 80px;
    height: 80px;
    object-fit: cover;
    background: var(--color-subtle-bg);
    border-radius: 4px;
  `,
  ItemDetails: styled.div`
    flex-grow: 1;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-areas:
      "name"
      "meta"
      "price";
    gap: 0.25rem;

    @media (min-width: 768px) {
      grid-template-columns: 1fr auto;
      grid-template-areas:
        "name price"
        "meta price";
      gap: 0.25rem 1rem;
      align-items: center;
    }
  `,
  ItemName: styled.div`
    grid-area: name;
    font-family: var(--font-serif);
    font-size: 1.1rem;
    color: var(--text-primary);
  `,
  ItemMeta: styled.div`
    grid-area: meta;
    font-size: 0.85rem;
    color: var(--text-secondary);
  `,
  ItemPrice: styled.div`
    grid-area: price;
    font-family: var(--font-sans);
    font-weight: 600;
    font-size: 0.9rem;
    color: var(--text-primary);
    margin-top: 0.25rem;
    display: flex;
    align-items: center;
    justify-content: flex-start;

    @media (min-width: 768px) {
      margin-top: 0;
      justify-content: flex-end;
    }
  `,
};

const OrderItems = ({ orderSnapshot }) => {
  return (
    <S.ContentCard>
      <S.SectionTitle>
        <S.TitleGroup>
          <S.TitleIcon>
            <Package size={24} />
          </S.TitleIcon>
          Purchased Items ({orderSnapshot?.length || 0})
        </S.TitleGroup>
      </S.SectionTitle>

      <S.ItemsListWrapper>
        {orderSnapshot?.map((item, index) => {
          const itemKey = item._id || `${item.productId}-${item.size || index}`;
          return (
            <S.ItemRowCard key={itemKey}>
              <S.ItemImage src={item.imageUrl} alt={item.name} />
              <S.ItemDetails>
                <S.ItemName>{item.name}</S.ItemName>
                <S.ItemMeta>
                  Qty: {item.quantity}
                  {item.size ? ` • Size: ${item.size}` : ""}
                </S.ItemMeta>
                <S.ItemPrice>₹{item.lineTotal?.toLocaleString()}</S.ItemPrice>
              </S.ItemDetails>
            </S.ItemRowCard>
          );
        })}
      </S.ItemsListWrapper>
    </S.ContentCard>
  );
};

export default OrderItems;


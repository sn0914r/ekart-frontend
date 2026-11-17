import styled from "@emotion/styled";

const S = {
  InfoContainer: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
  `,
  TitleBox: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    border-bottom: 1px solid var(--color-border-light, #eee);
    padding-bottom: 1.5rem;
  `,
  Title: styled.h1`
    font-family: var(--font-serif);
    font-size: 2.25rem;
    font-weight: 400;
    color: var(--text-primary);
    margin: 0;
    letter-spacing: var(--letter-spacing-tight, -0.02em);

    @media (max-width: 576px) {
      font-size: 1.75rem;
    }
  `,
  Price: styled.div`
    font-family: var(--font-sans);
    font-weight: 700;
    font-size: 1.5rem;
    color: var(--text-primary);
  `,
  CategoryTag: styled.span`
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    font-weight: 600;
  `,
  DescriptionBox: styled.div`
    font-family: var(--font-sans);
    font-size: 0.85rem;
    line-height: 1.7;
    color: var(--text-secondary, #666666);
    padding-top: 2rem;
  `,
};

const ProductInfo = ({ product }) => {
  if (!product) return null;

  return (
    <S.InfoContainer>
      <S.TitleBox>
        {product.category && <S.CategoryTag>{product.category}</S.CategoryTag>}
        <S.Title>{product.name}</S.Title>
        <S.Price>₹{(product.price || 0).toLocaleString()}</S.Price>
      </S.TitleBox>
      <S.DescriptionBox>
        {product.description || "No description provided for this product."}
      </S.DescriptionBox>
    </S.InfoContainer>
  );
};

export default ProductInfo;


import { useState } from "react";
import styled from "@emotion/styled";
import Modal from "@shared/components/Modal";

const DESCRIPTION_CHAR_THRESHOLD = 180;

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
  DescriptionWrap: styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.65rem;
    padding-top: 0.5rem;
  `,
  DescriptionBox: styled.div`
    font-family: var(--font-sans);
    font-size: 0.85rem;
    line-height: 1.7;
    color: var(--text-secondary, #666666);

    ${({ $clamped }) =>
      $clamped &&
      `
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    `}
  `,
  ReadMoreBtn: styled.button`
    background: none;
    border: none;
    padding: 0;
    font-family: var(--font-sans);
    font-size: 0.72rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-primary);
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
    opacity: 0.8;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 1;
    }
  `,
  ModalDescription: styled.p`
    font-family: var(--font-sans);
    font-size: 0.92rem;
    line-height: 1.8;
    color: var(--text-secondary);
    margin: 0;
    white-space: pre-line;
  `,
};

const ProductInfo = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!product) return null;

  const description =
    product.description || "No description provided for this product.";
  const isLongDescription = description.length > DESCRIPTION_CHAR_THRESHOLD;

  return (
    <>
      <S.InfoContainer>
        <S.TitleBox>
          {product.category && (
            <S.CategoryTag>{product.category}</S.CategoryTag>
          )}
          <S.Title>{product.name}</S.Title>
          <S.Price>₹{(product.price || 0).toLocaleString()}</S.Price>
        </S.TitleBox>

        <S.DescriptionWrap>
          <S.DescriptionBox $clamped={isLongDescription}>
            {description}
          </S.DescriptionBox>

          {isLongDescription && (
            <S.ReadMoreBtn
              type="button"
              onClick={() => setIsModalOpen(true)}
            >
              Read more
            </S.ReadMoreBtn>
          )}
        </S.DescriptionWrap>
      </S.InfoContainer>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={product.name || "Product Details"}
        maxWidth="560px"
      >
        <S.ModalDescription>{description}</S.ModalDescription>
      </Modal>
    </>
  );
};

export default ProductInfo;

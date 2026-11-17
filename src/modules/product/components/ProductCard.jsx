import { useState } from "react";
import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='400' viewBox='0 0 300 400'%3E%3Crect width='300' height='400' fill='%23f5f5f5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%23999999'%3ENo Image Available%3C/text%3E%3C/svg%3E";

const S = {
  CardWrapper: styled.div`
    background-color: var(--bg-primary);

    &:hover img {
      transform: scale(1.05);
    }

    &:hover .view-product-btn {
      transform: translateY(0);
      opacity: 1;
    }
  `,
  ImageContainer: styled.div`
    position: relative;
    aspect-ratio: 3/4;
    width: 100%;
    overflow: hidden;
    background-color: var(--color-subtle-bg, #f5f5f5);
  `,
  ImageLink: styled(Link)`
    display: block;
    height: 100%;
    width: 100%;
    text-decoration: none;
  `,
  ProductImage: styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.7s ease-out;
  `,
  SoldOutOverlay: styled.div`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-white-overlay, rgba(255, 255, 255, 0.7));
    backdrop-filter: blur(2px);
  `,
  SoldOutText: styled.span`
    font-family: var(--font-serif);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose, 0.1em);
    color: var(--text-primary);
  `,
  WishlistButton: styled.button`
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 15;
    background: var(--bg-white, #ffffff);
    border: none;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 2px 5px var(--color-shadow-soft, rgba(0, 0, 0, 0.1));
    color: ${(props) =>
      props.$active ? "var(--color-error, #dc2626)" : "var(--text-primary)"};
    transition: transform 0.2s, color 0.2s;

    &:hover {
      transform: scale(1.1);
    }
  `,
  ViewProductLink: styled(Link)`
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 3.5rem;
    background-color: var(--bg-dark, #000000);
    color: var(--text-on-dark, #ffffff);
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    cursor: pointer;
    transform: translateY(100%);
    transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1);
    z-index: 10;
    padding-bottom: 0.5rem;

    &:hover {
      background-color: var(--bg-dark-hover, #1a1a1a);
      color: var(--text-on-dark, #ffffff);
    }
  `,
  ProductContent: styled.div`
    display: flex;
    flex-direction: column;
    padding-top: 0.75rem;
    gap: 0.25rem;
  `,
  TitleRow: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.75rem;
  `,
  ProductName: styled.h3`
    font-family: var(--font-serif);
    font-size: 1.125rem;
    font-weight: 400;
    color: var(--text-primary);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    margin: 0;
    line-height: 1.2;
  `,
  Price: styled.span`
    font-family: var(--font-sans);
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--text-primary);
    flex-shrink: 0;
  `,
  StockInfo: styled.div`
    font-family: var(--font-sans);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose, 0.1em);
    color: var(--text-primary);
    opacity: 0.6;
  `,
};

const ProductCard = ({
  id,
  imageUrl,
  name,
  price,
  stock,
  className,
  isInWishlist,
  onToggleWishlist,
}) => {
  const [imgSrc, setImgSrc] = useState(imageUrl || FALLBACK_IMAGE);

  return (
    <S.CardWrapper data-id={id} className={className}>
      <S.ImageContainer>
        <S.ImageLink to={`/product/${id}`}>
          <S.ProductImage
            src={imgSrc}
            alt={name}
            loading="lazy"
            onError={() => setImgSrc(FALLBACK_IMAGE)}
          />
          {stock <= 0 && (
            <S.SoldOutOverlay>
              <S.SoldOutText>Sold Out</S.SoldOutText>
            </S.SoldOutOverlay>
          )}
        </S.ImageLink>

        <S.WishlistButton
          $active={isInWishlist}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleWishlist?.(id);
          }}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={18} fill={isInWishlist ? "currentColor" : "none"} />
        </S.WishlistButton>

        <S.ViewProductLink to={`/product/${id}`} className="view-product-btn">
          VIEW PRODUCT
        </S.ViewProductLink>
      </S.ImageContainer>

      <S.ProductContent>
        <S.TitleRow>
          <S.ProductName title={name}>{name}</S.ProductName>
          <S.Price>₹{(price || 0).toLocaleString()}</S.Price>
        </S.TitleRow>
        <S.StockInfo>{stock} Stock</S.StockInfo>
      </S.ProductContent>
    </S.CardWrapper>
  );
};

export default ProductCard;

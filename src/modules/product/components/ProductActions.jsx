import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import { Lock, ShoppingBag } from "lucide-react";
import { useProductActions } from "../hooks";
import { COLOR_MAP } from "../product.constants";

const S = {
  ActionsContainer: styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    flex: 1;
  `,
  BottomActions: styled.div`
    margin-top: auto;
    padding-top: 1.25rem;
  `,
  OptionGroup: styled.div`
    margin-bottom: 1.5rem;
  `,
  OptionHeading: styled.h3`
    font-size: 1rem;
    font-weight: 700;
    font-family: var(--font-sans);
    color: var(--text-primary);
    margin: 0 0 0.75rem 0;
  `,
  SwatchRow: styled.div`
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;

    @media (max-width: 576px) {
      gap: 1rem;
    }
  `,
  SwatchItem: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;

    &:hover .color-circle {
      box-shadow:
        0 0 0 2px #fff,
        0 0 0 3px #ccc;
    }
  `,
  ColorSwatch: styled.div`
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: ${(props) => props.$colorHex || "#ccc"};
    box-shadow: ${(props) =>
      props.$active
        ? "0 0 0 2px #fff, 0 0 0 3px var(--color-black, #000)"
        : "0 0 0 1px #e5e5e5"};
    transition: all 0.2s ease;
  `,
  ColorLabel: styled.span`
    font-size: 0.75rem;
    color: var(--text-primary);
    font-family: var(--font-sans);
    text-align: center;
  `,
  SizeRow: styled.div`
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;

    @media (max-width: 576px) {
      gap: 0.5rem;
    }
  `,
  SizePill: styled.div`
    padding: 0.5rem 1rem;
    min-width: 3.5rem;
    text-align: center;
    color: ${(props) =>
      props.$active ? "var(--bg-white, #fff)" : "var(--text-primary)"};
    background-color: ${(props) =>
      props.$active ? "var(--color-black, #000)" : "transparent"};
    border: 1px solid
      ${(props) =>
        props.$active
          ? "var(--color-black, #000)"
          : "var(--color-subtle-border, #e0e0e0)"};
    border-radius: 4px;
    cursor: pointer;
    font-family: var(--font-sans);
    font-size: 0.95rem;
    font-weight: 500;
    transition: all 0.2s ease;

    &:hover {
      border-color: var(--color-black, #000);
    }
  `,
  StockWrapper: styled.div`
    margin-bottom: 1.5rem;
    padding-top: 0.25rem;
  `,
  StockBadge: styled.span`
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.85rem;
    font-weight: 500;
    color: ${(props) =>
      props.$outOfStock
        ? "var(--color-error, #b91c1c)"
        : "var(--color-success, #15803d)"};

    &::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: ${(props) =>
        props.$outOfStock
          ? "var(--color-error, #b91c1c)"
          : "var(--color-success, #15803d)"};
    }
  `,
  ActionBtn: styled.button`
    width: 100%;
    padding: 1rem;
    display: flex;
    gap: 0.5rem;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    font-weight: 600;
    font-family: var(--font-sans);
    border: none;
    border-radius: 4px;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.2s ease;
    background: ${(props) =>
      props.$variant === "secondary"
        ? "var(--bg-secondary, #f5f5f5)"
        : props.$variant === "danger"
          ? "var(--color-error, #dc2626)"
          : "var(--color-black, #000)"};
    color: ${(props) =>
      props.$variant === "secondary"
        ? "var(--text-primary, #000)"
        : "var(--bg-white, #fff)"};
    letter-spacing: ${(props) =>
      props.$variant === "danger" ? "0.15em" : "0.05em"};

    &:hover:not(:disabled) {
      opacity: 0.88;
      ${(props) =>
        props.$variant === "danger" && "transform: translateY(-2px);"}
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
};

const ProductActions = ({ product, colors = [] }) => {
  const navigate = useNavigate();
  const {
    isAuthenticated,
    isAdded,
    outOfStock,
    activeSize,
    setActiveSize,
    handleAddToCart,
    isAddingToCart,
    handleRemoveFromCart,
    isRemovingFromCart,
  } = useProductActions(product);

  if (!product) return null;

  return (
    <S.ActionsContainer>
      {/* Colors */}
      {colors && colors.length > 1 && (
        <S.OptionGroup>
          <S.OptionHeading>Color</S.OptionHeading>
          <S.SwatchRow>
            {colors.map((c) => {
              const hex = COLOR_MAP[c.color.toLowerCase()] || c.color;
              return (
                <S.SwatchItem
                  key={c._id}
                  onClick={() => navigate(`/product/${c._id}`)}
                >
                  <S.ColorSwatch
                    className="color-circle"
                    $colorHex={hex}
                    $active={c._id === product._id}
                  />
                  <S.ColorLabel>
                    {c.color.charAt(0).toUpperCase() + c.color.slice(1)}
                  </S.ColorLabel>
                </S.SwatchItem>
              );
            })}
          </S.SwatchRow>
        </S.OptionGroup>
      )}

      {/* Sizes */}
      {product.attributes?.size && product.attributes.size.length > 0 && (
        <S.OptionGroup>
          <S.OptionHeading>Size</S.OptionHeading>
          <S.SizeRow>
            {product.attributes.size.map((sz) => (
              <S.SizePill
                key={sz}
                $active={activeSize === sz}
                onClick={() => setActiveSize(sz)}
              >
                {sz}
              </S.SizePill>
            ))}
          </S.SizeRow>
        </S.OptionGroup>
      )}

      <S.BottomActions>
        {/* Stock Status */}
        <S.StockWrapper>
          <S.StockBadge $outOfStock={outOfStock}>
            {outOfStock
              ? "Out of Stock"
              : `In Stock (${product.stock} available)`}
          </S.StockBadge>
        </S.StockWrapper>

        {/* Actions */}
        {!isAuthenticated ? (
          <S.ActionBtn onClick={() => navigate("/auth/login")}>
            <Lock size={16} /> Login to Add to Cart
          </S.ActionBtn>
        ) : isAdded ? (
          <S.ActionBtn
            onClick={handleRemoveFromCart}
            disabled={isRemovingFromCart}
            $variant="danger"
          >
            {isRemovingFromCart ? "REMOVING..." : "REMOVE FROM CART"}
          </S.ActionBtn>
        ) : outOfStock ? (
          <S.ActionBtn disabled>OUT OF STOCK</S.ActionBtn>
        ) : (
          <S.ActionBtn onClick={handleAddToCart} disabled={isAddingToCart}>
            {isAddingToCart ? (
              "ADDING..."
            ) : (
              <>
                ADD TO CART <ShoppingBag size={18} />
              </>
            )}
          </S.ActionBtn>
        )}
      </S.BottomActions>
    </S.ActionsContainer>
  );
};

export default ProductActions;

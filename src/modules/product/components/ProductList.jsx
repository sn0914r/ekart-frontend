import styled from "@emotion/styled";
import ProductCard from "./ProductCard";

const S = {
  ListContainer: styled.div`
    margin-top: 2rem;
  `,
};

const ProductList = ({ products = [], onToggleWishlist, isItemInWishlist }) => {
  return (
    <S.ListContainer className="row row-gap-5">
      {products.map((product) => {
        const productId = product._id || product.id;
        return (
          <ProductCard
            key={productId}
            id={productId}
            name={product.name}
            price={product.price}
            stock={product.stock}
            imageUrl={product.images?.[0] || ""}
            className="col-6 col-md-4 col-lg-3"
            isInWishlist={Boolean(isItemInWishlist?.(productId))}
            onToggleWishlist={onToggleWishlist}
          />
        );
      })}
    </S.ListContainer>
  );
};

export default ProductList;


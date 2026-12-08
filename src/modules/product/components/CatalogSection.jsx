import { useRef } from "react";
import styled from "@emotion/styled";
import { useWishlist } from "@modules/wishlist/hooks";
import { Loader, Pagination, ErrorMessage } from "@shared/components";
import { useGetProductsQuery } from "../product.query";
import { useProductFilters } from "../hooks";
import ProductList from "./ProductList";
import CatalogHeader from "./CatalogHeader";
import ProductFilter from "./ProductFilter";

const S = {
  Catalog: styled.section`
    padding: 4rem 0 1rem;
    margin: 0 auto;
    scroll-margin-top: 100px;
  `,
  EmptyTitle: styled.h3`
    font-family: var(--font-serif);
    text-align: center;
    padding: 5rem 0;
    color: var(--text-secondary);
    font-size: 1.5rem;
  `,
};

const CatalogSection = () => {
  const containerRef = useRef(null);

  const { filters, updateFilters, handlePageChangeInternal } =
    useProductFilters();
  const { toggleWishlist, isItem } = useWishlist();

  const {
    data: response,
    isLoading,
    error,
    refetch,
  } = useGetProductsQuery(filters);

  const products = response?.data?.products || [];
  const totalPages = response?.data?.totalPages || 1;
  const currentPage = response?.data?.page || 1;

  const handlePageChange = (newPage) => {
    handlePageChangeInternal(newPage);
    if (containerRef.current) {
      const topOffset = containerRef.current.offsetTop - 100;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  return (
    <S.Catalog id="products" ref={containerRef}>
      <CatalogHeader />
      {error ? (
        <ErrorMessage
          error={error}
          heading="Products Unavailable"
          onRetry={refetch}
        >
          We couldn’t load the products. Please try again.
        </ErrorMessage>
      ) : (
        <div className="container">
          <ProductFilter updateFilters={updateFilters} filters={filters} />

          {isLoading ? (
            <Loader />
          ) : products.length === 0 ? (
            <S.EmptyTitle>No products found</S.EmptyTitle>
          ) : (
            <ProductList
              products={products}
              onToggleWishlist={toggleWishlist}
              isItemInWishlist={isItem}
            />
          )}

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      )}
    </S.Catalog>
  );
};

export default CatalogSection;


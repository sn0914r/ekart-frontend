import styled from "@emotion/styled";
import Loader from "@shared/components/Loader";
import NotFound from "@app/pages/NotFoundPage";
import { useProductPage } from "../hooks";
import {
  ProductPageHeader,
  ProductGallery,
  ProductInfo,
  ProductActions,
} from "../components";

const S = {
  PageWrapper: styled.div`
    padding: 2rem 0 4rem;
    min-height: 80vh;
    min-height: 80dvh;
    background-color: var(--bg-primary);

    @media (max-width: 991px) {
      padding: 1.5rem 0 2rem;
    }
  `,
  LoaderWrapper: styled.div`
    min-height: 60vh;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 1rem;
  `,
  LoadingText: styled.span`
    color: var(--text-secondary);
    font-size: 0.85rem;
    font-family: var(--font-sans);
  `,
  InfoColumn: styled.div`
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
  `,
};

const ProductPage = () => {
  const { product, isProductPageLoading, colors } = useProductPage();

  if (isProductPageLoading) {
    return (
      <S.PageWrapper>
        <div className="container">
          <S.LoaderWrapper>
            <Loader />
            <S.LoadingText>Loading Product Data...</S.LoadingText>
          </S.LoaderWrapper>
        </div>
      </S.PageWrapper>
    );
  }

  if (!product) {
    return (
      <NotFound
        errorCode="404"
        title="Product Not Found."
        message="The item you are looking for does not exist or has been removed."
        buttonLink="/"
        buttonText="Back to Shop"
      />
    );
  }

  return (
    <S.PageWrapper>
      <div className="container">
        <ProductPageHeader />

        <div className="row g-4 gy-5">
          <div className="col-12 col-lg-6">
            <ProductGallery images={product.images || []} />
          </div>

          <div className="col-12 col-lg-6 ps-lg-5">
            <S.InfoColumn>
              <ProductInfo product={product} />
              <ProductActions product={product} colors={colors} />
            </S.InfoColumn>
          </div>
        </div>
      </div>
    </S.PageWrapper>
  );
};

export default ProductPage;

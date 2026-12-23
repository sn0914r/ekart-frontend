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
    padding: 2rem 0;
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    background-color: var(--bg-primary);

    @media (max-width: 991px) {
      padding: 1.5rem 0 2.5rem;
    }
  `,
  Container: styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
  `,
  MainContent: styled.div`
    margin: auto 0;
    padding: 1rem 0;

    @media (max-width: 991px) {
      margin: 0;
      padding: 0;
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
    gap: 2rem;

    @media (min-width: 992px) {
      height: 100%;
    }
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
      <S.Container className="container">
        <ProductPageHeader />

        <S.MainContent>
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
        </S.MainContent>
      </S.Container>
    </S.PageWrapper>
  );
};

export default ProductPage;

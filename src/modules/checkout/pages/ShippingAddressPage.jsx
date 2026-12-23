import styled from "@emotion/styled";
import { ROUTES } from "@constants/routes";
import {
  CheckoutHeader,
  ShippingAddressHeader,
  ShippingAddressForm,
} from "../components";
import shippingLayoutImage from "@assets/shipping-label-layout.png";

const S = {
  FullHeightContainer: styled.div`
    position: relative;
    min-height: 100vh;
    min-height: 100dvh;
    width: 100%;
    overflow: hidden;
  `,
  RowWrapper: styled.div`
    min-height: 100vh;
    min-height: 100dvh;
  `,
  FormSection: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 2rem;
    background-color: var(--bg-primary, #ffffff);
    min-height: 100vh;
    min-height: 100dvh;

    @media (max-width: 991px) {
      padding: 5rem 1.5rem 4rem;
    }
  `,
  HeaderOverlay: styled.div`
    position: absolute;
    top: 2rem;
    left: 0;
    right: 0;
    z-index: 10;
    pointer-events: none;

    @media (max-width: 991px) {
      top: 1.5rem;
    }
  `,
  HeaderInner: styled.div`
    display: inline-block;
    pointer-events: auto;
  `,
  FormContent: styled.div`
    width: 100%;
    max-width: 450px;
    animation: fadeIn 0.8s ease-out;

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  ImageWrapper: styled.div`
    flex: 1;
    width: 100%;
    position: relative;
    min-height: 400px;
    background-color: var(--bg-secondary, #f5f5f5);

    img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,
};

const ShippingAddressPage = () => {
  return (
    <S.FullHeightContainer className="container-fluid p-0">
      <S.HeaderOverlay>
        <div className="container">
          <S.HeaderInner>
            <CheckoutHeader to={ROUTES.CHECKOUT.BASE} />
          </S.HeaderInner>
        </div>
      </S.HeaderOverlay>

      <S.RowWrapper className="row g-0">
        <div className="col-12 col-lg-6 order-2 order-lg-1">
          <S.FormSection>
            <S.FormContent>
              <ShippingAddressHeader />
              <ShippingAddressForm />
            </S.FormContent>
          </S.FormSection>
        </div>

        <div className="col-12 col-lg-6 order-1 order-lg-2 d-none d-lg-flex flex-column">
          <S.ImageWrapper>
            <img
              src={shippingLayoutImage}
              alt="Premium shipping box with label"
            />
          </S.ImageWrapper>
        </div>
      </S.RowWrapper>
    </S.FullHeightContainer>
  );
};

export default ShippingAddressPage;

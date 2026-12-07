import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import { useCheckoutAddress } from "../hooks";
import {
  CheckoutHeader,
  CheckoutSidebar,
  AddressSelection,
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
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const isProcessing = false;
  const {
    addresses,
    selectedAddress,
    setSelectedAddress,
    navigateToAddressForm,
  } = useCheckoutAddress();

  return (
    <S.PageWrapper>
      <div className="container">
        <CheckoutHeader />

        <div className="row g-4 g-lg-5">
          <div className="col-12 col-lg-8">
            <AddressSelection
              addresses={addresses}
              selectedAddress={selectedAddress}
              onSelectAddress={setSelectedAddress}
              onAddAddress={navigateToAddressForm}
            />
          </div>

          <div className="col-12 col-lg-4">
            <CheckoutSidebar
              isProcessing={isProcessing}
              canPlaceOrder={!!selectedAddress}
              onClickOverride={() => {
                navigate("/checkout/payment", { state: { selectedAddress } });
              }}
            />
          </div>
        </div>
      </div>
    </S.PageWrapper>
  );
};

export default CheckoutPage;

import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import Button from "@shared/components/Button";
import OrderSummaryCard from "./OrderSummaryCard";

const S = {
  SidebarContainer: styled.div`
    position: sticky;
    top: 2rem;
  `,
};

const CheckoutSidebar = ({
  isProcessing,
  canPlaceOrder,
  onClickOverride,
  buttonTextOverride,
  overrideTotalItems,
  overrideSubtotal,
}) => {
  const navigate = useNavigate();

  return (
    <S.SidebarContainer>
      <OrderSummaryCard
        overrideTotalItems={overrideTotalItems}
        overrideSubtotal={overrideSubtotal}
      />
      <Button
        disabled={isProcessing || !canPlaceOrder}
        onClick={onClickOverride || (() => navigate("/checkout/payment"))}
        style={{ marginTop: "1.5rem" }}
      >
        {isProcessing
          ? "Processing..."
          : buttonTextOverride || "Select payment method"}
      </Button>
    </S.SidebarContainer>
  );
};

export default CheckoutSidebar;

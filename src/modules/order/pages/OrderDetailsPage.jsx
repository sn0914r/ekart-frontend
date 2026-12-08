import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@constants/routes";
import Loader from "@shared/components/Loader";
import NotFound from "@app/pages/NotFoundPage";
import { useOrderDetails } from "../hooks";
import {
  OrderHeader,
  OrderStatusOverview,
  OrderItems,
  DeliveryInfo,
  OrderSummary,
  PaymentDetails,
  CancelOrderModal,
  OrderTimeline,
} from "../components/detailsComponents";

const S = {
  PageWrapper: styled.div`
    padding: 2rem 0;
    min-height: 80vh;
    min-height: 80dvh;
    background-color: var(--bg-primary);
  `,
  BackLinkWrapper: styled.div`
    margin-bottom: 1.5rem;

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-family: var(--font-sans);
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text-secondary);
      cursor: pointer;
      text-decoration: none;
      transition: color 0.2s ease;

      &:hover {
        color: var(--color-black);
      }
    }
  `,
  LoaderWrapper: styled.div`
    min-height: 40vh;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 1rem;
  `,
};

const OrderDetailsPage = () => {
  const {
    order,
    isLoading,
    isError,
    isCancelModalOpen,
    setIsCancelModalOpen,
    formatDate,
    executeCancel,
    isPending,
    taxAmount,
    shippingFee,
    isUpdatingOrder,
    handleRetryPayment,
  } = useOrderDetails();

  if (isLoading) {
    return (
      <S.PageWrapper>
        <div className="container">
          <S.LoaderWrapper>
            <Loader />
          </S.LoaderWrapper>
        </div>
      </S.PageWrapper>
    );
  }

  if (isError || !order) {
    return (
      <NotFound
        errorCode="404"
        title="Order Not Found."
        message="This order does not exist or may have been removed."
        buttonLink="/orders"
        buttonText="Back to Orders"
      />
    );
  }

  return (
    <S.PageWrapper>
      <div className="container">
        <S.BackLinkWrapper>
          <Link to={ROUTES.ORDERS.LIST}>
            <ArrowLeft size={16} /> Back to Orders
          </Link>
        </S.BackLinkWrapper>

        <OrderHeader
          order={order}
          formatDate={formatDate}
          isPending={isPending}
          setIsCancelModalOpen={setIsCancelModalOpen}
          isUpdatingOrder={isUpdatingOrder}
          handleRetryPayment={handleRetryPayment}
        />

        <OrderStatusOverview order={order} formatDate={formatDate} />

        <div className="row">
          <div className="col-12 col-lg-6">
            <OrderItems orderSnapshot={order.orderSnapshot} />
            <DeliveryInfo shippingAddress={order.shippingAddress} />
          </div>

          <div className="col-12 col-lg-6">
            <OrderTimeline timeline={order.timeline} formatDate={formatDate} />
            <OrderSummary
              subTotal={order.subTotal}
              taxAmount={taxAmount}
              shippingFee={shippingFee}
            />
            <PaymentDetails
              paymentDetails={order.paymentDetails}
              orderId={order.orderId || order._id}
              paymentStatus={order.paymentStatus}
            />
          </div>
        </div>
      </div>

      <CancelOrderModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        isUpdatingOrder={isUpdatingOrder}
        executeCancel={executeCancel}
        order={order}
        itemCount={order.orderSnapshot?.length || 0}
        totalAmount={(order.subTotal || 0) + taxAmount + shippingFee}
      />
    </S.PageWrapper>
  );
};

export default OrderDetailsPage;

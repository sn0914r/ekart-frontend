import { useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "@lib/toast";
import { useCheckoutPayment } from "./useInitiatePayment";
import {
  useGetOrderQuery,
  useCreateOrderMutation,
} from "@modules/order/order.query";

export const usePaymentWorkflow = () => {
  const location = useLocation();
  const selectedAddress = location.state?.selectedAddress;

  const [selectedMethod, setSelectedMethod] = useState(null);
  const [createdOrderId, setCreatedOrderId] = useState(null);

  const {
    startPayment,
    isPaymentProcessing,
    pendingOrderId: routeOrderId,
    isAwaitingVerification,
  } = useCheckoutPayment();

  const activeOrderId = createdOrderId || routeOrderId;
  const { data: orderResponse } = useGetOrderQuery(activeOrderId);
  const { mutate: createOrder, isPending: isCreatingOrder } =
    useCreateOrderMutation();

  const order = orderResponse?.data;
  const overrideSubtotal = order?.subTotal;
  const overrideTotalItems = order?.orderSnapshot?.reduce(
    (acc, item) => acc + item.quantity,
    0,
  );

  const isProcessing = isPaymentProcessing || isCreatingOrder;

  const handleProceed = () => {
    if (!selectedMethod) return;

    if (!activeOrderId) {
      if (!selectedAddress) {
        toast.error("Shipping address is missing");
        return;
      }

      const { id: _unusedId, ...shippingAddress } = selectedAddress;
      const toastId = toast.loading("Creating order...");

      createOrder(
        { shippingAddress },
        {
          onSuccess: (orderDetails) => {
            const newOrderId =
              orderDetails?.data?.orderId ||
              orderDetails?.orderId ||
              orderDetails;
            if (!newOrderId || typeof newOrderId !== "string") {
              toast.error("Order ID missing", { id: toastId });
              return;
            }
            toast.dismiss(toastId);
            setCreatedOrderId(newOrderId);
            startPayment(selectedMethod, newOrderId);
          },
          onError: (err) => {
            toast.error(err.message || "Failed to create order", {
              id: toastId,
            });
          },
        },
      );
    } else {
      startPayment(selectedMethod, activeOrderId);
    }
  };

  return {
    selectedMethod,
    setSelectedMethod,
    isProcessing,
    isAwaitingVerification,
    overrideSubtotal,
    overrideTotalItems,
    handleProceed,
    activeOrderId,
  };
};

export default usePaymentWorkflow;

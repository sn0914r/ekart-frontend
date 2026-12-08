import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "@lib/toast";
import { useClearCartMutation } from "@modules/cart/cart.query";
import { useCheckoutQueryFacade } from "../checkout.query";
import { useCashfreePoll } from "./useCashfreePoll";
import { processPayment } from "../payment";

export const useCheckoutPayment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const { initiatePayment, isInitiating } = useCheckoutQueryFacade();
  const { mutate: mutateCart } = useClearCartMutation();
  const { startPolling } = useCashfreePoll();
  const [isWaitingForCashfree, setIsWaitingForCashfree] = useState(false);
  const [cashfreeOrderId, setCashfreeOrderId] = useState(null);

  const pendingOrderId = location.state?.orderId;

  const handlePaymentFailure = async (payload) => {
    toast.error(
      `Payment Failed: ${payload.failureDescription || "Unknown error"}`,
    );
  };

  const startPayment = (method, dynamicOrderId) => {
    const finalOrderId = dynamicOrderId || pendingOrderId;

    if (!finalOrderId) {
      toast.error("Order ID is missing. Cannot initiate payment.");
      return;
    }

    setIsProcessing(true);
    const toastId = toast.loading("Initiating payment...");

    const returnUrl = `${window.location.origin}/orders/payment-callback`;

    initiatePayment(
      { orderId: finalOrderId, method, returnUrl },
      {
        onSuccess: (response) => {
          toast.dismiss(toastId);
          const data = response?.data || response;
          processPayment({
            data,
            finalOrderId,
            method,
            handlers: {
              setIsProcessing,
              setIsWaitingForCashfree,
              setCashfreeOrderId,
              startPolling,
              mutateCart,
              navigate,
              handlePaymentFailure,
            },
          });
        },
        onError: (err) => {
          toast.error(err.message || "Failed to initiate payment", {
            id: toastId,
          });
        },
        onSettled: () => {
          setIsProcessing(false);
        },
      },
    );
  };

  return {
    startPayment,
    isPaymentProcessing: isProcessing || isInitiating,
    pendingOrderId,
    isAwaitingVerification: isWaitingForCashfree,
    cashfreeOrderId,

    // Backward-compatibility aliases
    handleInitiatePayment: startPayment,
    isProcessing: isProcessing || isInitiating,
    orderId: pendingOrderId,
    isWaitingForCashfree,
  };
};

export const useInitiatePayment = useCheckoutPayment;
export const useInitatePayment = useCheckoutPayment;
export default useCheckoutPayment;

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { initiatePayment as apiInitiatePayment } from "./checkout.api";
import { ORDERS } from "./checkout.constants";

export const useCheckoutQueryFacade = () => {
  const queryClient = useQueryClient();

  const initiatePaymentMutation = useMutation({
    mutationFn: ({ orderId, method, returnUrl }) =>
      apiInitiatePayment({ orderId, method, returnUrl }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ORDERS] });
    },
  });

  return {
    // INFO: Actions
    initiatePayment: initiatePaymentMutation.mutate,
    initiatePaymentAsync: initiatePaymentMutation.mutateAsync,

    // INFO: Status & Error
    isInitiating: initiatePaymentMutation.isPending,
    initiationError: initiatePaymentMutation.error,

    // INFO: Utility
    reset: initiatePaymentMutation.reset,
  };
};

export const useCheckoutQuery = useCheckoutQueryFacade;
export const useInitiatePaymentMutation = useCheckoutQueryFacade;

export default useCheckoutQueryFacade;

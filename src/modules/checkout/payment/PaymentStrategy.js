import { toast } from "@lib/toast";
import { RZP_METHOD_MAP } from "../checkout.constants";

export class RazorpayStrategy {
  pay({ data, finalOrderId, method, handlers }) {
    const { razorpayKeyId, orderId: rzpOrderId, paymentLink } = data;
    const { navigate, mutateCart, handlePaymentFailure } = handlers;

    let lastFailedPaymentId = null;
    const rzpMethod = RZP_METHOD_MAP[method] || "upi";
    const razorpayOrderId = rzpOrderId || paymentLink;

    const options = {
      key: razorpayKeyId || import.meta.env.VITE_RAZORPAY_KEY,
      name: "eKart",
      amount: 0, // INFO: Amount is pre-locked on backend POE order
      currency: "INR",
      order_id: razorpayOrderId,
      handler: (response) => {
        toast.success("Payment completed successfully!");
        mutateCart();
        navigate("/orders/success", {
          state: {
            orderId: finalOrderId,
            razorpayPaymentId: response.razorpay_payment_id,
          },
        });
      },
      image: null,
      config: {
        display: {
          blocks: {
            custom: {
              name: "Payment Method",
              instruments: [{ method: rzpMethod }],
            },
          },
          sequence: ["block.custom"],
          preferences: {
            show_default_blocks: false,
          },
        },
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", async (response) => {
      const paymentId = response?.error?.metadata?.payment_id;

      // INFO: Prevent duplicate event triggers for the same failed attempt
      if (lastFailedPaymentId === paymentId) return;
      lastFailedPaymentId = paymentId;

      const payload = {
        orderId: finalOrderId,
        razorpayOrderId: response?.error?.metadata?.order_id,
        razorpayPaymentId: paymentId,
        failureCode: response?.error?.code,
        failureReason: response?.error?.reason,
        failureDescription: response?.error?.description,
      };

      if (handlePaymentFailure) {
        await handlePaymentFailure(payload);
      }
    });

    rzp.open();
  }
}

export class CashfreeStrategy {
  pay({ data, finalOrderId, handlers }) {
    const { paymentLink, paymentId } = data;
    const {
      setIsProcessing,
      setIsWaitingForCashfree,
      setCashfreeOrderId,
      startPolling,
      mutateCart,
      navigate,
    } = handlers;

    setIsProcessing?.(false);
    setIsWaitingForCashfree?.(true);
    setCashfreeOrderId?.(finalOrderId);

    // INFO: Open Cashfree Modal via SDK
    try {
      const cashfree = window.Cashfree({ mode: "sandbox" });
      cashfree
        .checkout({
          paymentSessionId: paymentLink,
          redirectTarget: "_modal",
        })
        .catch(() => {}); // Polling will catch the outcome
    } catch (err) {
      console.error("Cashfree SDK error", err);
    }

    // INFO: Poll backend in background to verify payment status
    startPolling?.({
      orderId: finalOrderId,
      paymentLink,
      cfPaymentId: paymentId,
      onPaid: ({ orderId: paidOrderId, cfPaymentId }) => {
        setIsWaitingForCashfree?.(false);
        mutateCart?.();
        navigate?.("/orders/success", {
          state: {
            orderId: paidOrderId,
            razorpayPaymentId: cfPaymentId || paymentId || "cf_payment",
          },
        });
        setTimeout(() => window.location.reload(), 200);
      },
      onFailed: (reason) => {
        setIsWaitingForCashfree?.(false);
        toast.error(reason || "Payment verification failed");
      },
    });
  }
}

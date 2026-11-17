import { useEffect, useRef, useCallback } from "react";
import { getOrder } from "@modules/order/order.api";

const POLL_INTERVAL_MS = 3000;
const MAX_POLLS = 40; // 40 * 3s = 2 minutes max

export const useCashfreePoll = () => {
  const pollRef = useRef(null);
  const countRef = useRef(0);
  const newTabRef = useRef(null);

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
    countRef.current = 0;
  }, []);

  const startPolling = useCallback(
    ({ orderId, cfPaymentId, onPaid, onFailed }) => {
      stopPolling();

      pollRef.current = setInterval(async () => {
        countRef.current += 1;

        if (countRef.current > MAX_POLLS) {
          stopPolling();
          onFailed?.("Payment verification timed out. Please contact support.");
          return;
        }

        try {
          const response = await getOrder(orderId);
          const order = response?.data;

          const isPaid =
            order?.paymentStatus === "PAID" ||
            order?.paymentStatus === "paid" ||
            order?.orderStatus === "CONFIRMED";

          if (isPaid) {
            stopPolling();
            newTabRef.current?.close();
            onPaid?.({ orderId, cfPaymentId });
          }
        } catch {
          // Silently ignore transient errors during polling
        }
      }, POLL_INTERVAL_MS);
    },
    [stopPolling],
  );

  // Clean up on unmount
  useEffect(() => {
    return () => stopPolling();
  }, [stopPolling]);

  return { startPolling, stopPolling };
};

export default useCashfreePoll;

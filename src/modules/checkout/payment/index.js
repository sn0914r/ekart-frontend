import { toast } from "@lib/toast";
import { RazorpayStrategy, CashfreeStrategy } from "./PaymentStrategy";

const STRATEGIES = {
  razorpay: new RazorpayStrategy(),
  cashfree: new CashfreeStrategy(),
};

export const processPayment = ({ data, finalOrderId, method, handlers }) => {
  const strategy = STRATEGIES[data?.gateway?.toLowerCase()];

  if (!strategy) {
    toast.error(`Unsupported payment gateway: ${data?.gateway || "N/A"}`);
    return;
  }

  return strategy.pay({ data, finalOrderId, method, handlers });
};

// Backward-compatibility alias
export const handlePaymentGateway = processPayment;

export { RazorpayStrategy, CashfreeStrategy };
export default processPayment;

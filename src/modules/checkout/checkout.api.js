import api from "@lib/http";

export const initiatePayment = async ({ orderId, method, returnUrl }) => {
  return await api("/payments/initiate", {
    method: "POST",
    body: { orderId, method, returnUrl },
  });
};

export default { initiatePayment };

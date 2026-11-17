import api from "@lib/http";

export const getOrder = async (id) => {
  return await api(`/orders/${id}`);
};

export const getOrders = async (page = 1, limit = 10) => {
  return await api(`/orders?page=${page}&limit=${limit}`);
};

export const getOrderRefunds = async (id) => {
  return await api(`/orders/${id}/refunds`);
};

export const createOrder = async ({ items, shippingAddress }) => {
  return await api("/orders", {
    method: "POST",
    body: { items, shippingAddress },
  });
};

/**
 * Updates Order status or Shipping status
 * @param {string} object.id - orderId
 * @param {object} object.payload - { orderStatus: string || shippingAddress: object }
 */
export const updateOrder = async ({ id, ...payload }) => {
  return await api(`/orders/${id}`, {
    method: "PATCH",
    body: payload,
  });
};

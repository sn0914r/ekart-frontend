import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getOrder,
  getOrders,
  getOrderRefunds,
  createOrder,
  updateOrder,
} from "./order.api";

export const ORDERS_QUERY_KEY = ["orders"];

export const useGetOrderQuery = (id) => {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: () => getOrder(id),
    enabled: !!id,
  });
};

export const useGetOrdersQuery = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["orders", page, limit],
    queryFn: () => getOrders(page, limit),
  });
};

export const useGetOrderRefundsQuery = (id, options = {}) => {
  return useQuery({
    queryKey: ["orders", id, "refunds"],
    queryFn: () => getOrderRefunds(id),
    enabled: !!id && (options.enabled !== undefined ? options.enabled : true),
    ...options,
  });
};

export const useCreateOrderMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload) => createOrder(payload),
    onSuccess: ({ data }) => {
      if (data?.orderId) {
        qc.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
        return data.orderId;
      }
      throw new Error("Invalid order details received.");
    },
  });
};

export const useUpdateOrderMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload) => updateOrder(payload),
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ["orders", variables.id] });
      qc.invalidateQueries({ queryKey: ["orders", variables.id, "refunds"] });
      qc.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
      qc.invalidateQueries({ queryKey: ["user", "profile"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
};

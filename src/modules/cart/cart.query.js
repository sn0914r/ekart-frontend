import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAuthStore from "@app/authStore";
import {
  getCart,
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from "./cart.api";

export const CART_QUERY_KEY = ["cart"];

export const useCartQuery = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: CART_QUERY_KEY,
    queryFn: getCart,
    enabled: isAuthenticated,
  });
};

export const useAddToCartMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data) => addToCart(data),
    onSuccess: (responseBody) => qc.setQueryData(CART_QUERY_KEY, responseBody),
  });
};

export const useIncrementQuantityMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (productId) => incrementQuantity(productId),
    onMutate: async (productId) => {
      await qc.cancelQueries({ queryKey: CART_QUERY_KEY });
      const previousCart = qc.getQueryData(CART_QUERY_KEY);

      qc.setQueryData(CART_QUERY_KEY, (old) => {
        if (!old || !old.data) return old;
        return {
          ...old,
          data: {
            ...old.data,
            items: old.data.items.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          },
        };
      });

      return { previousCart };
    },
    onError: (err, productId, context) => {
      if (context?.previousCart) {
        qc.setQueryData(CART_QUERY_KEY, context.previousCart);
      }
    },
    onSuccess: (responseBody) => qc.setQueryData(CART_QUERY_KEY, responseBody),
  });
};

export const useDecrementQuantityMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (productId) => decrementQuantity(productId),
    onMutate: async (productId) => {
      await qc.cancelQueries({ queryKey: CART_QUERY_KEY });
      const previousCart = qc.getQueryData(CART_QUERY_KEY);

      qc.setQueryData(CART_QUERY_KEY, (old) => {
        if (!old || !old.data) return old;
        return {
          ...old,
          data: {
            ...old.data,
            items: old.data.items.map((item) =>
              item.productId === productId
                ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                : item,
            ),
          },
        };
      });

      return { previousCart };
    },
    onError: (err, productId, context) => {
      if (context?.previousCart) {
        qc.setQueryData(CART_QUERY_KEY, context.previousCart);
      }
    },
    onSuccess: (responseBody) => qc.setQueryData(CART_QUERY_KEY, responseBody),
  });
};

export const useRemoveFromCartMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (productId) => removeFromCart(productId),
    onMutate: async (productId) => {
      await qc.cancelQueries({ queryKey: CART_QUERY_KEY });
      const previousCart = qc.getQueryData(CART_QUERY_KEY);

      qc.setQueryData(CART_QUERY_KEY, (old) => {
        if (!old || !old.data) return old;
        return {
          ...old,
          data: {
            ...old.data,
            items: old.data.items.filter(
              (item) => item.productId !== productId,
            ),
          },
        };
      });

      return { previousCart };
    },
    onError: (err, productId, context) => {
      if (context?.previousCart) {
        qc.setQueryData(CART_QUERY_KEY, context.previousCart);
      }
    },
    onSuccess: (responseBody) => qc.setQueryData(CART_QUERY_KEY, responseBody),
  });
};

export const useClearCartMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: clearCart,
    onMutate: async () => {
      await qc.cancelQueries({ queryKey: CART_QUERY_KEY });
      const previousCart = qc.getQueryData(CART_QUERY_KEY);

      qc.setQueryData(CART_QUERY_KEY, (old) => {
        if (!old || !old.data) return old;
        return {
          ...old,
          data: {
            ...old.data,
            items: [],
          },
        };
      });

      return { previousCart };
    },
    onError: (err, variables, context) => {
      if (context?.previousCart) {
        qc.setQueryData(CART_QUERY_KEY, context.previousCart);
      }
    },
    onSuccess: (responseBody) => qc.setQueryData(CART_QUERY_KEY, responseBody),
  });
};

export const useCartQueryFacade = () => {
  const query = useCartQuery();
  const addMutation = useAddToCartMutation();
  const incrementMutation = useIncrementQuantityMutation();
  const decrementMutation = useDecrementQuantityMutation();
  const removeMutation = useRemoveFromCartMutation();
  const clearMutation = useClearCartMutation();

  const cartItems = query.data?.data?.items ?? [];

  return {
    cartItems,
    rawCart: query.data?.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    addItem: (data, options) => addMutation.mutate(data, options),
    increaseQty: (productId, options) =>
      incrementMutation.mutate(productId, options),
    decreaseQty: (productId, options) =>
      decrementMutation.mutate(productId, options),
    removeItem: (productId, options) =>
      removeMutation.mutate(productId, options),
    clearCart: (options) => clearMutation.mutate(undefined, options),
    isMutating:
      addMutation.isPending ||
      incrementMutation.isPending ||
      decrementMutation.isPending ||
      removeMutation.isPending ||
      clearMutation.isPending,
  };
};

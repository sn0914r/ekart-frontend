import { useCallback, useMemo } from "react";
import { toast } from "@lib/toast";
import useAuthStore from "@app/authStore";
import { useCartQueryFacade } from "../cart.query";

export const useCart = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const {
    cartItems,
    rawCart,
    isLoading,
    isError,
    error,
    refetch,
    isMutating,
    addItem: addItemMutation,
    increaseQty: increaseQtyMutation,
    decreaseQty: decreaseQtyMutation,
    removeItem: removeItemMutation,
    clearCart: clearCartMutation,
  } = useCartQueryFacade();

  // INFO: O(1) set lookup for fast checking
  const cartProductIds = useMemo(
    () => new Set(cartItems.map((item) => item.productId)),
    [cartItems],
  );

  const isItemInCart = useCallback(
    (productId) => cartProductIds.has(productId),
    [cartProductIds],
  );

  const totalAmount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + (item.price || 0) * (item.quantity || 1),
        0,
      ),
    [cartItems],
  );

  const totalItemsCount = useMemo(
    () => cartItems.reduce((total, item) => total + (item.quantity || 1), 0),
    [cartItems],
  );

  const calculateTotal = useCallback(() => totalAmount, [totalAmount]);

  const totalCartItemsCount = useCallback(
    () => totalItemsCount,
    [totalItemsCount],
  );

  const increaseQty = useCallback(
    (productId) => {
      increaseQtyMutation(productId, {
        onError: (err) =>
          toast.error(err.message || "Failed to increase quantity"),
      });
    },
    [increaseQtyMutation],
  );

  const decreaseQty = useCallback(
    (productId) => {
      decreaseQtyMutation(productId, {
        onError: (err) =>
          toast.error(err.message || "Failed to decrease quantity"),
      });
    },
    [decreaseQtyMutation],
  );

  const removeItem = useCallback(
    (productId) => {
      removeItemMutation(productId, {
        onSuccess: () => toast.success("Item removed from cart"),
        onError: (err) => toast.error(err.message || "Failed to remove item"),
      });
    },
    [removeItemMutation],
  );

  const addItem = useCallback(
    (data) => {
      addItemMutation(data, {
        onSuccess: () => toast.success("Added to cart"),
        onError: (err) => toast.error(err.message || "Failed to add to cart"),
      });
    },
    [addItemMutation],
  );

  const clearAll = useCallback(() => {
    clearCartMutation({
      onSuccess: () => toast.success("Cart cleared"),
      onError: (err) => toast.error(err.message || "Failed to clear cart"),
    });
  }, [clearCartMutation]);

  return {
    cartItems,
    items: cartItems,
    rawCart,
    isLoading,
    isError,
    error,
    refetch,
    isMutating,
    isAuthenticated,
    isItemInCart,
    totalAmount,
    totalItemsCount,
    calculateTotal,
    totalCartItemsCount,
    increaseQty,
    decreaseQty,
    removeItem,
    addItem,
    clearCart: clearAll,
  };
};

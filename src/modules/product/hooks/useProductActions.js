import { useState } from "react";
import { toast } from "@lib/toast";
import { useCart } from "@modules/cart/hooks";
import {
  useAddToCartMutation,
  useRemoveFromCartMutation,
} from "@modules/cart/cart.query";
import useAuthStore from "@app/authStore";

export const useProductActions = (product) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { isItemInCart } = useCart();
  const { mutate: addToCartMutation, isPending: isAddingToCart } =
    useAddToCartMutation();
  const { mutate: removeFromCartMutation, isPending: isRemovingFromCart } =
    useRemoveFromCartMutation();

  const defaultSize = product?.attributes?.size?.[0] || "";
  const [selectedSize, setSelectedSize] = useState("");
  const activeSize = selectedSize || defaultSize;

  const isAdded = isItemInCart(product?.id || product?._id);
  const outOfStock = (product?.stock ?? 0) <= 0;

  const handleAddToCart = () => {
    if (!isAuthenticated) return;
    if (!isAdded && !outOfStock) {
      addToCartMutation(
        {
          productId: product.id || product._id,
          variant: { size: activeSize },
        },
        {
          onSuccess: () => toast.success("Item added to cart"),
          onError: (err) => toast.error(err.message || "Failed to add item"),
        }
      );
    }
  };

  const handleRemoveFromCart = () => {
    if (!isAuthenticated) return;
    if (isAdded) {
      removeFromCartMutation(product.id || product._id, {
        onSuccess: () => toast.success("Item removed from cart"),
        onError: (err) => toast.error(err.message || "Failed to remove item"),
      });
    }
  };

  return {
    isAuthenticated,
    isAdded,
    outOfStock,
    activeSize,
    setActiveSize: setSelectedSize,
    handleAddToCart,
    isAddingToCart,
    handleRemoveFromCart,
    isRemovingFromCart,
  };
};

export default useProductActions;


import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "@lib/toast";
import useAuthStore from "@app/authStore";
import { useWishlistQueryFacade } from "../wishlist.query";

export const useWishlist = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const {
    items,
    isLoading,
    isError,
    error,
    refetch,
    isMutating,
    addItem,
    removeItem: removeWishlistItem,
    clearItems,
  } = useWishlistQueryFacade();

  // INFO: O(1) set lookup for fast checking in product grids
  const wishlistIds = useMemo(
    () => new Set(items.map((item) => item.productId)),
    [items],
  );

  const isItem = useCallback(
    (productId) => wishlistIds.has(productId),
    [wishlistIds],
  );

  const removeItem = useCallback(
    (productId) => {
      removeWishlistItem(productId, {
        onSuccess: () => toast.success("Removed from Wishlist"),
        onError: () => toast.error("Failed to remove item"),
      });
    },
    [removeWishlistItem],
  );

  const addToWishlist = useCallback(
    (productId) => {
      addItem(productId, {
        onSuccess: () => toast.success("Added to Wishlist"),
        onError: () => toast.error("Failed to add to wishlist"),
      });
    },
    [addItem],
  );

  const toggleWishlist = useCallback(
    (productId) => {
      if (!isAuthenticated) {
        toast.info("Please login to add to your wishlist", {
          action: { label: "Login", onClick: () => navigate("/auth/login") },
        });
        return;
      }

      if (isItem(productId)) {
        removeItem(productId);
      } else {
        addToWishlist(productId);
      }
    },
    [isAuthenticated, isItem, removeItem, addToWishlist, navigate],
  );

  const clearAll = useCallback(() => {
    clearItems({
      onSuccess: () => toast.success("Wishlist cleared"),
      onError: () => toast.error("Failed to clear wishlist"),
    });
  }, [clearItems]);

  return {
    wishlist: items,
    items,
    isLoading,
    isError,
    error,
    refetch,
    isMutating,
    isAuthenticated,
    isItem,
    isInWishlist: isItem,
    addToWishlist,
    removeItem,
    toggleWishlist,
    clearAll,
  };
};

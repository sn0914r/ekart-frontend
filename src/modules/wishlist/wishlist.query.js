import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAuthStore from "@app/authStore";
import {
  getWishList,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} from "./wishlist.api";

export const WISHLIST_QUERY_KEY = ["wishlist"];

// INFO: Internal React Query hooks (private to this module)
const useWishlistQuery = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: getWishList,
    enabled: isAuthenticated,
  });
};

const useAddMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (productId) => addToWishlist({ productId }),
    onSuccess: () => qc.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY }),
  });
};

const useRemoveMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (productId) => removeFromWishlist({ productId }),
    onMutate: async (productId) => {
      await qc.cancelQueries({ queryKey: WISHLIST_QUERY_KEY });
      const previousWishlist = qc.getQueryData(WISHLIST_QUERY_KEY);

      qc.setQueryData(WISHLIST_QUERY_KEY, (old) => {
        if (!old || !old.data) return old;
        return {
          ...old,
          data: old.data.filter((item) => item.productId !== productId),
        };
      });

      return { previousWishlist };
    },
    onError: (err, productId, context) => {
      if (context?.previousWishlist) {
        qc.setQueryData(WISHLIST_QUERY_KEY, context.previousWishlist);
      }
    },
    onSettled: () => qc.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY }),
  });
};

const useClearMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: clearWishlist,
    onMutate: async () => {
      await qc.cancelQueries({ queryKey: WISHLIST_QUERY_KEY });
      const previousWishlist = qc.getQueryData(WISHLIST_QUERY_KEY);

      qc.setQueryData(WISHLIST_QUERY_KEY, (old) => {
        if (!old || !old.data) return old;
        return {
          ...old,
          data: [],
        };
      });

      return { previousWishlist };
    },
    onError: (err, variables, context) => {
      if (context?.previousWishlist) {
        qc.setQueryData(WISHLIST_QUERY_KEY, context.previousWishlist);
      }
    },
    onSettled: () => qc.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY }),
  });
};

export const useWishlistQueryFacade = () => {
  const query = useWishlistQuery();
  const addMutation = useAddMutation();
  const removeMutation = useRemoveMutation();
  const clearMutation = useClearMutation();

  const items = query.data?.data ?? [];

  return {
    items,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    addItem: (productId, options) => addMutation.mutate(productId, options),
    removeItem: (productId, options) =>
      removeMutation.mutate(productId, options),
    clearItems: (options) => clearMutation.mutate(undefined, options),
    isMutating:
      addMutation.isPending ||
      removeMutation.isPending ||
      clearMutation.isPending,
  };
};

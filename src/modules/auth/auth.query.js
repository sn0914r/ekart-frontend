import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAuthStore from "@app/authStore";
import {
  login,
  register,
  logout,
  forgotPassword,
  resetPassword,
  getUserProfile,
} from "./auth.api";

export const USER_PROFILE_QUERY_KEY = ["user", "profile"];
const CACHE_INVALIDATION_KEYS = [
  USER_PROFILE_QUERY_KEY,
  ["orders"],
  ["products"],
  ["cart"],
  ["wishlist"],
];

export const useGetUserProfileQuery = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: USER_PROFILE_QUERY_KEY,
    queryFn: getUserProfile,
    enabled: !!isAuthenticated,
  });
};

export const useLoginMutation = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload) => login(payload),
    onSuccess: ({ data }) => {
      const accessToken = data?.accessToken;
      if (accessToken) setAuth(accessToken);
      CACHE_INVALIDATION_KEYS.forEach((key) =>
        qc.invalidateQueries({ queryKey: key }),
      );
    },
  });
};

export const useRegisterMutation = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload) => register(payload),
    onSuccess: ({ data }) => {
      const accessToken = data?.accessToken;
      if (accessToken) setAuth(accessToken);
      CACHE_INVALIDATION_KEYS.forEach((key) =>
        qc.invalidateQueries({ queryKey: key }),
      );
    },
  });
};

export const useLogoutMutation = () => {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      clearAuth();
      qc.clear();
    },
  });
};

export const useForgotPasswordMutation = () => {
  return useMutation({
    mutationFn: (payload) => forgotPassword(payload),
  });
};

export const useResetPasswordMutation = () => {
  return useMutation({
    mutationFn: (payload) => resetPassword(payload),
  });
};

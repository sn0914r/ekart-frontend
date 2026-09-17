import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../api";
import useAuthStore from "@app/store/authStore";

export const useGetUserProfileQuery = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["user", "profile"],
    queryFn: getUserProfile,
    enabled: !!isAuthenticated,
  });
};

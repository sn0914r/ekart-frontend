import { useQuery } from "@tanstack/react-query";
import { getProductMeta } from "../../api";

export const useGetProductMetaQuery = () => {
  return useQuery({
    queryKey: ["products", "meta"],
    queryFn: getProductMeta,
    staleTime: 1000 * 60 * 15,
  });
};

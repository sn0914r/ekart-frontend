import { useQuery } from "@tanstack/react-query";
import {
  getProductById,
  getProducts,
  getProductColorsByName,
  getProductMeta,
} from "./product.api";

export const PRODUCTS_QUERY_KEY = ["products"];

export const useGetProductsQuery = (queries = {}) => {
  return useQuery({
    queryKey: ["products", queries],
    queryFn: () => getProducts(queries),
  });
};

export const useGetProductByIdQuery = (id) => {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
};

export const useGetProductColorsByNameQuery = (productName) => {
  return useQuery({
    queryKey: ["products", "colors", productName],
    queryFn: () => getProductColorsByName(productName),
    enabled: !!productName,
  });
};

export const useGetProductMetaQuery = () => {
  return useQuery({
    queryKey: ["products", "meta"],
    queryFn: getProductMeta,
  });
};


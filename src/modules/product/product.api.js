import api from "@lib/http";

export const getProductById = async (productId) => {
  return await api(`/products/${productId}`);
};

export const getProducts = async (queries = {}) => {
  const searchParams = new URLSearchParams(queries).toString();
  const endpoint = searchParams ? `/products?${searchParams}` : "/products";
  return await api(endpoint);
};

export const getProductColorsByName = async (productName) => {
  const endpoint = `/products/colors?name=${encodeURIComponent(productName)}`;
  return await api(endpoint);
};

export const getProductMeta = async () => {
  return await api("/products/meta");
};


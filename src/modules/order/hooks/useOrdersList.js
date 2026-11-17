import { useState } from "react";
import { useGetOrdersQuery } from "../order.query";
import { ORDERS_PAGE_LIMIT } from "@constants/config";

export const useOrdersList = () => {
  const [page, setPage] = useState(1);
  const limit = ORDERS_PAGE_LIMIT;
  const { data, isLoading, error, isError, refetch } = useGetOrdersQuery(
    page,
    limit,
  );

  const orders = Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data?.data?.orders)
      ? data.data.orders
      : Array.isArray(data?.orders)
        ? data.orders
        : [];

  const rawPagination =
    data?.meta || data?.pagination || data?.data?.pagination;
  const total =
    rawPagination?.totalOrders ?? rawPagination?.total ?? orders.length;
  const paginationLimit = rawPagination?.limit ?? limit;
  const totalPages =
    rawPagination?.totalPages ??
    (paginationLimit ? Math.ceil(total / paginationLimit) : 1);

  const pagination = rawPagination
    ? {
        page: rawPagination.page ?? page,
        limit: paginationLimit,
        totalOrders: total,
        totalPages,
      }
    : null;

  return {
    orders,
    pagination,
    page,
    setPage,
    limit,
    isLoading,
    error,
    isError,
    refetch,
  };
};

export default useOrdersList;

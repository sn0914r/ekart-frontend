import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { PRICE, SORT, PAGE } from "@constants/filters";

export const useProductFilters = () => {
  const [params] = useSearchParams();
  const search = params.get("search") || "";

  const [filterState, setFilterState] = useState({
    minPrice: PRICE.MIN,
    maxPrice: PRICE.MAX,
    sort: SORT.LATEST,
    category: "",
    page: 1,
    limit: PAGE.LIMIT,
  });

  const filters = {
    ...filterState,
    search,
  };

  const updateFilters = (newFilters) => {
    setFilterState((prev) => ({
      ...prev,
      ...newFilters,
      page: 1,
    }));
  };

  const handlePageChangeInternal = (newPage) => {
    setFilterState((prev) => ({ ...prev, page: newPage }));
  };

  return {
    filters,
    updateFilters,
    setFilters: setFilterState,
    handlePageChangeInternal,
  };
};

export default useProductFilters;

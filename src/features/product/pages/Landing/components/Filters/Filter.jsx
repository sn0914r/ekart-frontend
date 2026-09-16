import { useState, useEffect } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import * as S from "./Filter.style";

import { PRICE, SORT, CATEGORY_OPTIONS } from "@constants/filters";
import { useGetProductMetaQuery } from "../../../../hooks/api/useGetProductMetaQuery";

const Filter = ({ updateFilters, filters = {} }) => {
  const [isOpen, setIsOpen] = useState(false);

  const { data: metaResponse } = useGetProductMetaQuery();
  const meta = metaResponse?.data;

  const ABS_MIN = meta?.priceRange?.min ?? PRICE.MIN;
  const ABS_MAX = meta?.priceRange?.max ?? PRICE.MAX;
  const MIN_GAP = PRICE.STEP;

  const {
    minPrice = "",
    maxPrice = "",
    sort = SORT.LATEST,
    category = "",
  } = filters;

  // Auto-sync initial static filter prices with backend's dynamic priceRange when loaded
  useEffect(() => {
    if (meta?.priceRange) {
      const { min, max } = meta.priceRange;
      const updates = {};
      if (filters.minPrice === PRICE.MIN || Number(filters.minPrice) < min) {
        updates.minPrice = min;
      }
      if (filters.maxPrice === PRICE.MAX || Number(filters.maxPrice) > max) {
        updates.maxPrice = max;
      }
      if (Object.keys(updates).length > 0) {
        updateFilters(updates);
      }
    }
  }, [meta?.priceRange, filters.minPrice, filters.maxPrice, updateFilters]);

  const categoryOptions = [
    { value: "", label: "All Categories" },
    ...(meta?.categories || CATEGORY_OPTIONS.filter((c) => c.value !== "")),
  ];

  const sortOptions = meta?.sortOptions || [
    { value: SORT.LATEST, label: "Latest Arrivals" },
    { value: SORT.PRICE_DESC, label: "Price: High to Low" },
    { value: SORT.PRICE_ASC, label: "Price: Low to High" },
  ];

  const getPercent = (value) => {
    if (ABS_MAX <= ABS_MIN) return 0;
    const clamped = Math.min(Math.max(Number(value), ABS_MIN), ABS_MAX);
    return Math.round(((clamped - ABS_MIN) / (ABS_MAX - ABS_MIN)) * 100);
  };

  const currentMin = minPrice === "" ? ABS_MIN : Number(minPrice);
  const currentMax = maxPrice === "" ? ABS_MAX : Number(maxPrice);
  const minVal = Math.min(Math.max(currentMin, ABS_MIN), ABS_MAX);
  const maxVal = Math.max(Math.min(currentMax, ABS_MAX), ABS_MIN);

  const leftPercent = getPercent(minVal);
  const rightPercent = getPercent(maxVal);
  const fillWidth = Math.max(0, rightPercent - leftPercent);

  const handleSortChange = (e) => {
    updateFilters({ sort: e.target.value });
  };

  const handleCategoryChange = (e) => {
    updateFilters({ category: e.target.value });
  };

  const handleMinChange = (e) => {
    const value = Math.max(Number(e.target.value), ABS_MIN);
    if (value <= maxVal - MIN_GAP) {
      updateFilters({ minPrice: value });
    }
  };

  const handleMaxChange = (e) => {
    const value = Math.min(Number(e.target.value), ABS_MAX);
    if (value >= minVal + MIN_GAP) {
      updateFilters({ maxPrice: value });
    }
  };

  // For text inputs
  const handleMinInput = (e) => updateFilters({ minPrice: e.target.value });
  const handleMaxInput = (e) => updateFilters({ maxPrice: e.target.value });

  return (
    <S.FilterWrapper>
      <div className="container">
        <S.FilterHeader className="d-flex justify-content-end">
          <S.ToggleBtn onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <>
                <X size={18} /> Hide Filters
              </>
            ) : (
              <>
                <SlidersHorizontal size={18} /> Filter & Sort
              </>
            )}
          </S.ToggleBtn>
        </S.FilterHeader>

        <S.CollapsibleContent isOpen={isOpen}>
          <div className="row align-items-end g-4">
            {/* Price Range */}
            <div className="col-12 col-md-5">
              <div className="mb-4">
                <S.Label>Price Range</S.Label>
                {/* Slider UI */}
                <S.SliderWrapper>
                  <S.SliderTrack />
                  <S.RangeFill
                    style={{
                      left: `${leftPercent}%`,
                      width: `${fillWidth}%`,
                    }}
                  />
                  <S.RangeInput
                    type="range"
                    min={ABS_MIN}
                    max={ABS_MAX}
                    value={minVal}
                    onChange={handleMinChange}
                    style={{ zIndex: minVal > ABS_MAX - MIN_GAP ? "5" : "3" }}
                  />
                  <S.RangeInput
                    type="range"
                    min={ABS_MIN}
                    max={ABS_MAX}
                    value={maxVal}
                    onChange={handleMaxChange}
                    style={{ zIndex: "4" }}
                  />
                </S.SliderWrapper>
              </div>

              <div className="d-flex align-items-center gap-3">
                <S.FilterGroup className="flex-grow-1">
                  <S.StyledInput
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={handleMinInput}
                    min="0"
                  />
                </S.FilterGroup>
                <div className="text-muted">-</div>
                <S.FilterGroup className="flex-grow-1">
                  <S.StyledInput
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={handleMaxInput}
                    min="0"
                  />
                </S.FilterGroup>
              </div>
            </div>

            {/* Category */}
            <div className="col-12 col-md-4">
              <S.FilterGroup>
                <S.Label>Category</S.Label>
                <S.StyledSelect value={category} onChange={handleCategoryChange}>
                  {categoryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </S.StyledSelect>
              </S.FilterGroup>
            </div>

            {/* Sort By */}
            <div className="col-12 col-md-3">
              <S.FilterGroup>
                <S.Label>Sort By</S.Label>
                <S.StyledSelect value={sort} onChange={handleSortChange}>
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </S.StyledSelect>
              </S.FilterGroup>
            </div>
          </div>
        </S.CollapsibleContent>
      </div>
    </S.FilterWrapper>
  );
};

export default Filter;

import { useState, useEffect } from "react";
import styled from "@emotion/styled";
import { SlidersHorizontal, X } from "lucide-react";
import { PRICE, SORT, CATEGORY_OPTIONS } from "@constants/filters";
import { useGetProductMetaQuery } from "../product.query";

const S = {
  FilterWrapper: styled.div`
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    margin-bottom: 2rem;
    transition: all 0.3s ease;
  `,
  FilterHeader: styled.div`
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 1rem 0;
  `,
  ToggleBtn: styled.button`
    background: none;
    border: none;
    font-family: var(--font-sans);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-primary);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.7;
    }
  `,
  CollapsibleContent: styled.div`
    overflow: hidden;
    transition:
      max-height 0.6s cubic-bezier(0.19, 1, 0.22, 1),
      opacity 0.6s cubic-bezier(0.19, 1, 0.22, 1),
      padding 0.6s cubic-bezier(0.19, 1, 0.22, 1);
    max-height: ${(props) => (props.$isOpen ? "500px" : "0")};
    opacity: ${(props) => (props.$isOpen ? "1" : "0")};
    padding-bottom: ${(props) => (props.$isOpen ? "2rem" : "0")};
  `,
  FilterGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex-grow: 1;
  `,
  Label: styled.label`
    font-family: var(--font-serif);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-loose, 0.1em);
    color: var(--text-primary);
    opacity: 0.8;
  `,
  StyledInput: styled.input`
    width: 100%;
    padding: 0.75rem;
    background-color: transparent;
    border: 1px solid var(--color-border, #e5e5e5);
    font-family: var(--font-sans);
    font-size: 0.875rem;
    color: var(--text-primary);
    outline: none;
    transition: all 0.2s ease;

    &:focus {
      border-color: var(--text-primary);
      background-color: rgba(0, 0, 0, 0.02);
    }

    &::placeholder {
      color: rgba(0, 0, 0, 0.3);
    }
  `,
  StyledSelect: styled.select`
    width: 100%;
    padding: 0.75rem;
    background-color: transparent;
    border: 1px solid var(--color-border, #e5e5e5);
    font-family: var(--font-sans);
    font-size: 0.875rem;
    color: var(--text-primary);
    outline: none;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23000000%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
    background-repeat: no-repeat;
    background-position: right 0.7rem top 50%;
    background-size: 0.65rem auto;
    transition: all 0.2s ease;

    &:focus {
      border-color: var(--text-primary);
      background-color: rgba(0, 0, 0, 0.02);
    }
  `,
  SliderWrapper: styled.div`
    position: relative;
    width: 100%;
    height: 4px;
    margin: 2rem 0;
  `,
  SliderTrack: styled.div`
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0.1);
    border-radius: 2px;
  `,
  RangeFill: styled.div`
    position: absolute;
    top: 0;
    bottom: 0;
    background: var(--text-primary);
    border-radius: 2px;
    max-width: 100%;
  `,
  RangeInput: styled.input`
    position: absolute;
    width: 100%;
    left: 0;
    height: 20px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    appearance: none;
    background: none;
    z-index: 10;
    margin: 0;
    touch-action: none;

    &::-webkit-slider-thumb {
      appearance: none;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--bg-primary, #ffffff);
      border: 2px solid var(--text-primary);
      cursor: grab;
      pointer-events: auto;
      transition:
        transform 0.1s ease,
        background-color 0.2s;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    &::-webkit-slider-thumb:active {
      cursor: grabbing;
      transform: scale(1.1);
    }

    &::-moz-range-thumb {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--bg-primary, #ffffff);
      border: 2px solid var(--text-primary);
      cursor: grab;
      pointer-events: auto;
      border: none;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    &::-moz-range-thumb:active {
      cursor: grabbing;
      transform: scale(1.1);
    }
  `,
  PriceRow: styled.div`
    display: flex;
    align-items: center;
    gap: 0.75rem;
  `,
  PriceDivider: styled.div`
    color: var(--text-secondary);
  `,
  SliderBox: styled.div`
    margin-bottom: 1.5rem;
  `,
};

const ProductFilter = ({ updateFilters, filters = {} }) => {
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

  const handleMinInput = (e) => updateFilters({ minPrice: e.target.value });
  const handleMaxInput = (e) => updateFilters({ maxPrice: e.target.value });

  return (
    <S.FilterWrapper>
      <div className="container">
        <S.FilterHeader>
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

        <S.CollapsibleContent $isOpen={isOpen}>
          <div className="row align-items-end g-4">
            {/* Price Range */}
            <div className="col-12 col-md-5">
              <S.SliderBox>
                <S.Label>Price Range</S.Label>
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
              </S.SliderBox>

              <S.PriceRow>
                <S.FilterGroup>
                  <S.StyledInput
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={handleMinInput}
                    min="0"
                  />
                </S.FilterGroup>
                <S.PriceDivider>-</S.PriceDivider>
                <S.FilterGroup>
                  <S.StyledInput
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={handleMaxInput}
                    min="0"
                  />
                </S.FilterGroup>
              </S.PriceRow>
            </div>

            {/* Category */}
            <div className="col-12 col-md-4">
              <S.FilterGroup>
                <S.Label>Category</S.Label>
                <S.StyledSelect
                  value={category}
                  onChange={handleCategoryChange}
                >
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

export default ProductFilter;


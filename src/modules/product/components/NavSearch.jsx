import { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import { Search, X } from "lucide-react";
import useUpdateSearchParams from "@shared/hooks/useUpdateSearchParams";

const S = {
  SearchOverlay: styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: ${(props) => (props.$isOpen ? "140px" : "0")};
    background-color: var(--bg-primary);
    z-index: 1100;
    overflow: hidden;
    transition: all 0.6s cubic-bezier(0.19, 1, 0.22, 1);
    border-bottom: 1px solid var(--color-black);

    @media (max-width: 768px) {
      height: ${(props) => (props.$isOpen ? "100px" : "0")};
    }
  `,
  SearchInput: styled.input`
    flex: 1;
    min-width: 0;
    border: none;
    background: none;
    font-family: var(--font-serif);
    font-size: 4rem;
    font-weight: 400;
    outline: none;
    color: var(--text-primary);
    letter-spacing: -0.02em;

    &::placeholder {
      color: #e0e0e0;
    }

    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  `,
  CloseBtn: styled.button`
    background: none;
    border: none;
    cursor: pointer;
    padding: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--text-primary);
    transition: transform 0.3s ease;

    &:hover {
      transform: rotate(90deg);
    }
  `,
};

const NavSearch = ({ isOpen, onClose }) => {
  const searchInputRef = useRef(null);
  const updateSearchParams = useUpdateSearchParams(1000);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current.focus(), 300);
    }
  }, [isOpen]);

  return (
    <S.SearchOverlay
      $isOpen={isOpen}
      className="d-flex align-items-center justify-content-center"
    >
      <div className="container d-flex align-items-center justify-content-center gap-3 gap-md-5">
        <div className="d-none d-md-block">
          <Search size={32} strokeWidth={1} />
        </div>

        <S.SearchInput
          ref={searchInputRef}
          placeholder="Search the archive..."
          type="text"
          onChange={(e) => updateSearchParams({ search: e.target.value })}
        />

        <S.CloseBtn onClick={onClose} aria-label="Close search">
          <X size={32} strokeWidth={1} />
        </S.CloseBtn>
      </div>
    </S.SearchOverlay>
  );
};

export default NavSearch;

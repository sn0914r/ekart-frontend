import styled from "@emotion/styled";

const S = {
  PaginationContainer: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    margin-top: 1rem;
    flex-wrap: wrap;
  `,
  PaginationButton: styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.5rem;
    height: 2.5rem;
    padding: 0 0.75rem;
    font-family: var(--font-sans);
    font-size: 0.875rem;
    font-weight: 500;
    color: ${(props) =>
      props.$active ? "var(--bg-primary)" : "var(--text-primary)"};
    background-color: ${(props) =>
      props.$active ? "var(--color-black)" : "transparent"};
    border: ${(props) =>
      props.$active ? "var(--border-fine)" : "1px solid transparent"};
    border-radius: 4px;
    cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
    opacity: ${(props) => (props.disabled ? 0.5 : 1)};
    transition: all 0.2s ease;

    @media (hover: hover) and (pointer: fine) {
      &.nav-btn:hover:not(:disabled) {
        background-color: var(--color-input-focus-bg);
        opacity: 0.8;
      }

      &.page-btn:hover:not(:disabled) {
        background-color: ${(props) =>
          props.$active
            ? "var(--color-black-hover)"
            : "var(--color-subtle-bg)"};
        border: ${(props) =>
          props.$active
            ? "var(--border-fine)"
            : "1px solid var(--color-subtle-border)"};
      }
    }
  `,
  PaginationEllipsis: styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.5rem;
    height: 2.5rem;
    color: var(--text-secondary);
  `,
};

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (!totalPages || totalPages <= 1) return null;

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  const renderPageNumbers = () => {
    const pages = [];

    if (totalPages <= 4) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        );
      }
    }

    return pages.map((p, index) => {
      if (p === "...") {
        return (
          <S.PaginationEllipsis key={`ellipsis-${index}`}>
            ...
          </S.PaginationEllipsis>
        );
      }
      return (
        <S.PaginationButton
          key={p}
          className="page-btn"
          $active={p === currentPage}
          onClick={() => handlePageChange(p)}
          aria-current={p === currentPage ? "page" : undefined}
        >
          {p}
        </S.PaginationButton>
      );
    });
  };

  return (
    <S.PaginationContainer aria-label="Pagination">
      <S.PaginationButton
        className="nav-btn"
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        &lt;
      </S.PaginationButton>
      {renderPageNumbers()}
      <S.PaginationButton
        className="nav-btn"
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
        aria-label="Next page"
      >
        &gt;
      </S.PaginationButton>
    </S.PaginationContainer>
  );
};

export default Pagination;

import styled from "@emotion/styled";
import Loader from "@shared/components/Loader";
import AuthPrompt from "@shared/components/AuthPrompt";
import { useWishlist } from "../hooks";
import {
  WishlistHeader,
  WishlistEmptyState,
  WishlistGrid,
} from "../components";

const S = {
  PageWrapper: styled.div`
    padding: 2rem 0 4rem;
    min-height: 80vh;
    min-height: 80dvh;
    background-color: var(--bg-primary);

    @media (max-width: 991px) {
      padding: 1.5rem 0 2rem;
    }
  `,
  ErrorWrapper: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    text-align: center;
  `,
  ErrorMessage: styled.p`
    font-size: 1rem;
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
  `,
  RetryButton: styled.button`
    background: var(--color-black);
    color: var(--color-white);
    border: none;
    padding: 0.75rem 1.75rem;
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.85;
    }
  `,
};

const WishlistPage = () => {
  const {
    wishlist,
    isAuthenticated,
    isLoading,
    isError,
    error,
    refetch,
    removeItem,
  } = useWishlist();

  if (isLoading) return <Loader />;

  return (
    <S.PageWrapper>
      <div className="container">
        {!isAuthenticated ? (
          <AuthPrompt
            title="Please Login"
            message="You need to be logged in to view your wishlist."
          />
        ) : isError ? (
          <S.ErrorWrapper>
            <S.ErrorMessage>
              {error?.message || "Failed to load wishlist. Please try again."}
            </S.ErrorMessage>
            <S.RetryButton onClick={() => refetch()}>Retry</S.RetryButton>
          </S.ErrorWrapper>
        ) : !wishlist || wishlist.length === 0 ? (
          <WishlistEmptyState />
        ) : (
          <>
            <WishlistHeader itemCount={wishlist.length} />
            <WishlistGrid items={wishlist} onRemove={removeItem} />
          </>
        )}
      </div>
    </S.PageWrapper>
  );
};

export default WishlistPage;

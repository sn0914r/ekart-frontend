import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { ROUTES } from "@constants/routes";
import { Loader, Pagination, ErrorMessage } from "@shared/components";
import OrderCard from "../components/OrderCard";
import { useOrdersList } from "../hooks";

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
  BackLinkWrapper: styled.div`
    margin-bottom: 1rem;

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-family: var(--font-sans);
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text-secondary);
      cursor: pointer;
      text-decoration: none;
      transition: color 0.2s ease;

      &:hover {
        color: var(--color-black);
      }
    }
  `,
  PageTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: 2.5rem;
    margin-bottom: 2rem;
    text-transform: uppercase;
    letter-spacing: -0.02em;
    color: var(--text-primary);
  `,
  EmptyState: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 400px;
    text-align: center;

    h2 {
      font-family: var(--font-serif);
      font-size: 1.5rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    p {
      color: var(--text-secondary);
      font-size: 0.95rem;
      margin-bottom: 1.5rem;
    }

    a {
      display: inline-block;
      padding: 0.75rem 2rem;
      background-color: var(--color-black);
      color: var(--bg-white);
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      transition: background-color 0.2s ease;

      &:hover {
        background-color: var(--color-black-hover);
      }
    }
  `,
  ErrorWrapper: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    padding: 3rem 0;
  `,
  RetryButton: styled.button`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: var(--color-black);
    color: var(--bg-white);
    border: none;
    border-radius: 4px;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.9;
    }
  `,
  PaginationSection: styled.div`
    margin-top: 3rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  `,
  PaginationSummary: styled.div`
    font-size: 0.85rem;
    color: var(--text-secondary);
    font-family: var(--font-sans);
  `,
};

const OrdersListPage = () => {
  const {
    orders,
    pagination,
    page,
    setPage,
    isLoading,
    error,
    isError,
    refetch,
  } = useOrdersList();

  if (isLoading) {
    return (
      <S.PageWrapper>
        <div className="container">
          <Loader />
        </div>
      </S.PageWrapper>
    );
  }

  if (isError) {
    return (
      <S.PageWrapper>
        <div className="container">
          <S.ErrorWrapper>
            <ErrorMessage error={error} />
            <S.RetryButton onClick={() => refetch()}>
              <RefreshCw size={16} /> Try Again
            </S.RetryButton>
          </S.ErrorWrapper>
        </div>
      </S.PageWrapper>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <S.PageWrapper>
        <div className="container">
          <S.EmptyState>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet.</p>
            <Link to="/">Start Shopping</Link>
          </S.EmptyState>
        </div>
      </S.PageWrapper>
    );
  }

  let start = 0;
  let end = 0;
  let totalOrders = 0;

  if (pagination) {
    const { limit, totalOrders: total } = pagination;
    totalOrders = total;
    start = (page - 1) * limit + 1;
    end = Math.min(page * limit, totalOrders);
  }

  return (
    <S.PageWrapper>
      <div className="container">
        <S.BackLinkWrapper>
          <Link to={ROUTES.PROFILE}>
            <ArrowLeft size={16} /> Back to Profile
          </Link>
        </S.BackLinkWrapper>
        <S.PageTitle>My Orders</S.PageTitle>
        <div className="row g-4">
          {orders.map((order) => {
            const key = order._id || order.id || order.orderId;
            return (
              <div className="col-12 col-md-6 col-lg-4" key={key}>
                <OrderCard order={order} />
              </div>
            );
          })}
        </div>
        {pagination && pagination.totalPages > 0 && (
          <S.PaginationSection>
            <S.PaginationSummary>
              <span>
                Showing {start}–{end} of {totalOrders} orders
              </span>
            </S.PaginationSummary>
            {pagination.totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={pagination.totalPages}
                onPageChange={setPage}
              />
            )}
          </S.PaginationSection>
        )}
      </div>
    </S.PageWrapper>
  );
};

export default OrdersListPage;


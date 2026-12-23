import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useAuthStore from "@app/authStore";
import {
  useLogoutMutation,
  useGetUserProfileQuery,
} from "@modules/auth/auth.query";
import Loader from "@shared/components/Loader";
import { ROUTES } from "@constants/routes";
import { UserInfo, UserStats, RecentOrders, GuestProfile } from "../components";

const S = {
  PageWrapper: styled.div`
    padding: 2rem 0 4rem;
    min-height: 80vh;
    min-height: 80dvh;
    background-color: var(--bg-primary);

    @media (max-width: 991px) {
      padding: 1.5rem 0 2.5rem;
    }
  `,
  BackLinkWrapper: styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
  `,
  BackButton: styled(Link)`
    background: none;
    border: none;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    text-decoration: none;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover {
      color: var(--text-primary);
    }
  `,
  PageTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: 2.5rem;
    margin-bottom: 2rem;
    text-transform: uppercase;
    letter-spacing: -0.02em;
    color: var(--text-primary);

    @media (max-width: 576px) {
      font-size: 1.75rem;
      margin-bottom: 1.5rem;
    }
  `,
  ErrorStateCard: styled.div`
    background: var(--color-subtle-bg);
    border: 1px solid var(--color-border-light);
    border-radius: 4px;
    padding: 3rem 2rem;
    text-align: center;
  `,
  ErrorMessage: styled.p`
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
  `,
  RetryButton: styled.button`
    background: var(--color-black);
    color: var(--bg-white);
    border: none;
    padding: 0.85rem 1.75rem;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    cursor: pointer;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.85;
    }
  `,
};

export default function ProfilePage() {
  const { user } = useAuthStore();
  const logoutMutation = useLogoutMutation();
  const {
    data: profileResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetUserProfileQuery();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (!user) {
    return <GuestProfile />;
  }

  const profileData = profileResponse?.data;
  const currentUser = profileData?.user || user;
  const stats = profileData?.stats;
  const recentOrders = profileData?.recentOrders;

  return (
    <S.PageWrapper>
      <div className="container">
        <S.BackLinkWrapper>
          <S.BackButton to={ROUTES.HOME}>
            <ArrowLeft size={16} /> Continue Shopping
          </S.BackButton>
        </S.BackLinkWrapper>

        <S.PageTitle>My Account</S.PageTitle>

        {isLoading ? (
          <Loader />
        ) : isError ? (
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <UserInfo user={currentUser} onLogout={handleLogout} />
            </div>
            <div className="col-12 col-lg-8">
              <S.ErrorStateCard>
                <S.ErrorMessage>
                  {error?.message || "Failed to load account details."}
                </S.ErrorMessage>
                <S.RetryButton type="button" onClick={() => refetch()}>
                  Try Again
                </S.RetryButton>
              </S.ErrorStateCard>
            </div>
          </div>
        ) : (
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <UserInfo user={currentUser} onLogout={handleLogout} />
            </div>

            <div className="col-12 col-lg-8">
              <UserStats stats={stats} />
              <RecentOrders orders={recentOrders} />
            </div>
          </div>
        )}
      </div>
    </S.PageWrapper>
  );
}

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import useAuthStore from "../../store/authStore";
import { useLogoutMutation } from "@features/auth/hooks/api/useLogoutMutation";
import { useGetUserProfileQuery } from "@features/auth/hooks/api/useGetUserProfileQuery";

import GuestProfile from "./components/GuestProfile/GuestProfile";
import UserInfo from "./components/UserInfo/UserInfo";
import UserStats from "./components/UserStats/UserStats";
import RecentOrders from "./components/RecentOrders/RecentOrders";
import Loader from "@shared/components/Loader/Loader";

import { ROUTES } from "@constants/routes";
import * as S from "./ProfilePage.styles";

export default function Profile() {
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
          <Link to={ROUTES.HOME}>
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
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

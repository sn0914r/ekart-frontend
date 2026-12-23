import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Package,
  ShoppingBag,
  Heart,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { ROUTES } from "@constants/routes";

const S = {
  SidebarPanel: styled.div`
    background-color: var(--color-subtle-bg);
    border: 1px solid var(--color-border-light);
    border-radius: 4px;
    padding: 2.25rem;
    display: flex;
    flex-direction: column;

    @media (max-width: 768px) {
      padding: 1.75rem;
    }
  `,
  ProfileHeader: styled.div`
    padding-bottom: 1.75rem;
    border-bottom: 2px solid var(--color-black);
    margin-bottom: 1.5rem;
  `,
  AvatarCircle: styled.div`
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background-color: var(--bg-primary);
    border: 1px solid var(--color-subtle-border);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    color: var(--text-primary);
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 500;
  `,
  UserName: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.6rem;
    font-weight: 500;
    color: var(--text-primary);
    margin: 0 0 0.75rem 0;
    letter-spacing: var(--letter-spacing-tight);
  `,
  UserMetaList: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  `,
  MetaItem: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.85rem;
    color: var(--text-secondary);
    opacity: 0.75;
    word-break: break-all;
  `,
  NavList: styled.nav`
    display: flex;
    flex-direction: column;
    margin-bottom: 1.5rem;
  `,
  NavItem: styled(Link)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.9rem 0;
    font-family: var(--font-sans);
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--text-primary);
    text-decoration: none;
    border-bottom: 1px solid var(--color-border-light);
    transition: padding-left 0.2s ease, opacity 0.2s ease;

    &:last-of-type {
      border-bottom: none;
    }

    &:hover {
      padding-left: 0.35rem;
      opacity: 0.75;
    }
  `,
  NavItemLeft: styled.span`
    display: flex;
    align-items: center;
    gap: 0.75rem;
  `,
  LogoutButton: styled.button`
    width: 100%;
    padding: 0.9rem 1rem;
    background: var(--bg-primary);
    border: 1px solid var(--color-subtle-border);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--color-error);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      border-color: var(--color-error);
      background-color: var(--color-error);
      color: var(--bg-white);
    }
  `,
};

const UserInfo = ({ user, onLogout }) => {
  if (!user) return null;

  const initials = (user.name || "")
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <S.SidebarPanel>
      <S.ProfileHeader>
        <S.AvatarCircle>
          {initials || <User size={22} strokeWidth={1.5} />}
        </S.AvatarCircle>

        <S.UserName>{user.name || "Member"}</S.UserName>

        <S.UserMetaList>
          {user.email && (
            <S.MetaItem>
              <Mail size={14} strokeWidth={1.5} />
              {user.email}
            </S.MetaItem>
          )}

          {user.phone && (
            <S.MetaItem>
              <Phone size={14} strokeWidth={1.5} />
              {user.phone}
            </S.MetaItem>
          )}
        </S.UserMetaList>
      </S.ProfileHeader>

      <S.NavList aria-label="Account Navigation">
        <S.NavItem to={ROUTES.ORDERS.LIST}>
          <S.NavItemLeft>
            <Package size={16} strokeWidth={1.5} />
            My Orders
          </S.NavItemLeft>
          <ChevronRight size={15} opacity={0.45} />
        </S.NavItem>

        <S.NavItem to={ROUTES.CART}>
          <S.NavItemLeft>
            <ShoppingBag size={16} strokeWidth={1.5} />
            Shopping Bag
          </S.NavItemLeft>
          <ChevronRight size={15} opacity={0.45} />
        </S.NavItem>

        <S.NavItem to={ROUTES.WISHLIST.BASE}>
          <S.NavItemLeft>
            <Heart size={16} strokeWidth={1.5} />
            Saved Items
          </S.NavItemLeft>
          <ChevronRight size={15} opacity={0.45} />
        </S.NavItem>
      </S.NavList>

      {onLogout && (
        <S.LogoutButton type="button" onClick={onLogout}>
          <LogOut size={14} strokeWidth={1.75} />
          Logout
        </S.LogoutButton>
      )}
    </S.SidebarPanel>
  );
};

export default UserInfo;

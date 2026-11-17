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
  SidebarCard: styled.div`
    background: var(--bg-primary, #ffffff);
    border: 1px solid var(--color-border-light, #eeeeee);
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
    display: flex;
    flex-direction: column;
  `,
  ProfileHeader: styled.div`
    padding: 2rem 1.5rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  `,
  AvatarCircle: styled.div`
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background-color: var(--color-subtle-bg, #f9f9f9);
    border: 1px solid var(--color-border-light, #eeeeee);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    color: var(--text-primary);
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 500;
    letter-spacing: -0.02em;
  `,
  UserName: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.45rem;
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
    letter-spacing: var(--letter-spacing-tight, -0.02em);
  `,
  UserMetaList: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
  `,
  MetaItem: styled.span`
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    color: var(--text-secondary);
  `,
  Divider: styled.div`
    height: 1px;
    background-color: var(--color-border-light, #eeeeee);
    width: 100%;
  `,
  NavList: styled.div`
    display: flex;
    flex-direction: column;
    padding: 0.5rem 0;
  `,
  NavItem: styled(Link)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.85rem 1.5rem;
    color: var(--text-primary);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 500;
    transition: all 0.2s ease;

    &:hover {
      background-color: var(--color-subtle-bg, #f9f9f9);
      color: var(--color-black);
    }
  `,
  NavItemLeft: styled.span`
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    font-family: var(--font-sans);
  `,
  LogoutButton: styled.button`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 1.1rem 1.5rem;
    background-color: transparent;
    border: none;
    border-top: 1px solid var(--color-border-light, #eeeeee);
    color: var(--color-error, #ff4d4d);
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background-color: rgba(255, 77, 77, 0.06);
    }
  `,
};

const UserInfo = ({ user, onLogout }) => {
  if (!user) return null;

  const getInitials = (name) => {
    if (!name) return "";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (
      parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
    ).toUpperCase();
  };

  const initials = getInitials(user.name);

  return (
    <S.SidebarCard>
      <S.ProfileHeader>
        <S.AvatarCircle>
          {initials ? initials : <User size={32} strokeWidth={1} />}
        </S.AvatarCircle>

        <S.UserName>{user.name || "Member"}</S.UserName>

        <S.UserMetaList>
          {user.email && (
            <S.MetaItem>
              <Mail size={13} strokeWidth={1.5} />
              {user.email}
            </S.MetaItem>
          )}

          {user.phone && (
            <S.MetaItem>
              <Phone size={13} strokeWidth={1.5} />
              {user.phone}
            </S.MetaItem>
          )}
        </S.UserMetaList>
      </S.ProfileHeader>

      <S.Divider />

      <S.NavList>
        <S.NavItem to={ROUTES.ORDERS.LIST}>
          <S.NavItemLeft>
            <Package size={16} strokeWidth={1.5} />
            My Orders
          </S.NavItemLeft>
          <ChevronRight size={14} color="var(--color-muted)" />
        </S.NavItem>

        <S.NavItem to={ROUTES.CART}>
          <S.NavItemLeft>
            <ShoppingBag size={16} strokeWidth={1.5} />
            Shopping Bag
          </S.NavItemLeft>
          <ChevronRight size={14} color="var(--color-muted)" />
        </S.NavItem>

        <S.NavItem to={ROUTES.WISHLIST.BASE}>
          <S.NavItemLeft>
            <Heart size={16} strokeWidth={1.5} />
            Saved Items
          </S.NavItemLeft>
          <ChevronRight size={14} color="var(--color-muted)" />
        </S.NavItem>
      </S.NavList>

      {onLogout && (
        <S.LogoutButton type="button" onClick={onLogout}>
          <LogOut size={15} strokeWidth={2} />
          Logout
        </S.LogoutButton>
      )}
    </S.SidebarCard>
  );
};

export default UserInfo;

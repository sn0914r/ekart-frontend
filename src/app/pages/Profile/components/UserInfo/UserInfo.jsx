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
import * as S from "./UserInfo.styles";

const UserInfo = ({ user, onLogout }) => {
  if (!user) return null;

  const getInitials = (name) => {
    if (!name) return "";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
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

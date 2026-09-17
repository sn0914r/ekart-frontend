import { Package, ShoppingBag, Heart, ArrowUpRight } from "lucide-react";
import { ROUTES } from "@constants/routes";
import * as S from "./UserStats.styles";

const UserStats = ({ stats }) => {
  if (!stats) return null;

  return (
    <S.StatsContainer>
      <S.StatsGrid>
        <S.StatCard to={ROUTES.ORDERS.LIST}>
          <S.StatHeader>
            <S.StatIconWrap>
              <Package size={18} strokeWidth={1.5} />
            </S.StatIconWrap>
            <ArrowUpRight size={15} color="var(--color-muted)" />
          </S.StatHeader>
          <S.StatValue>{stats.totalOrders ?? 0}</S.StatValue>
          <S.StatLabel>Orders Placed</S.StatLabel>
        </S.StatCard>

        <S.StatCard to={ROUTES.CART}>
          <S.StatHeader>
            <S.StatIconWrap>
              <ShoppingBag size={18} strokeWidth={1.5} />
            </S.StatIconWrap>
            <ArrowUpRight size={15} color="var(--color-muted)" />
          </S.StatHeader>
          <S.StatValue>{stats.cartItemsCount ?? 0}</S.StatValue>
          <S.StatLabel>Items In Bag</S.StatLabel>
        </S.StatCard>

        <S.StatCard to={ROUTES.WISHLIST.BASE}>
          <S.StatHeader>
            <S.StatIconWrap>
              <Heart size={18} strokeWidth={1.5} />
            </S.StatIconWrap>
            <ArrowUpRight size={15} color="var(--color-muted)" />
          </S.StatHeader>
          <S.StatValue>{stats.wishlistItemsCount ?? 0}</S.StatValue>
          <S.StatLabel>Saved Items</S.StatLabel>
        </S.StatCard>
      </S.StatsGrid>
    </S.StatsContainer>
  );
};

export default UserStats;

import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { Package, ShoppingBag, Heart, ArrowUpRight } from "lucide-react";
import { ROUTES } from "@constants/routes";

const S = {
  StatsContainer: styled.div`
    width: 100%;
    margin-bottom: 2.5rem;
  `,
  StatsGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;

    @media (max-width: 576px) {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }
  `,
  StatCard: styled(Link)`
    background: var(--bg-primary, #ffffff);
    border: 1px solid var(--color-border-light, #eeeeee);
    border-radius: 8px;
    padding: 1.5rem 1.25rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-decoration: none;
    color: inherit;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
    transition: all 0.2s ease;

    &:hover {
      border-color: var(--color-black);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
      transform: translateY(-2px);
    }
  `,
  StatHeader: styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 0.85rem;
  `,
  StatIconWrap: styled.div`
    width: 36px;
    height: 36px;
    border-radius: 6px;
    background-color: var(--color-subtle-bg, #f9f9f9);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-primary);
  `,
  StatValue: styled.span`
    font-family: var(--font-serif);
    font-size: 2rem;
    font-weight: 500;
    color: var(--text-primary);
    line-height: 1.1;
    margin-bottom: 0.25rem;
  `,
  StatLabel: styled.span`
    font-family: var(--font-sans);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--text-secondary);
  `,
};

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

import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ROUTES } from "@constants/routes";

const S = {
  StatsStrip: styled.div`
    width: 100%;
    margin-bottom: 2.5rem;
    background-color: var(--color-subtle-bg);
    border: 1px solid var(--color-border-light);
    border-radius: 4px;
    overflow: hidden;
    display: grid;
    grid-template-columns: repeat(3, 1fr);

    @media (max-width: 576px) {
      grid-template-columns: 1fr;
    }
  `,
  HoverOverlay: styled.div`
    position: absolute;
    inset: 0;
    background-color: var(--color-black);
    color: var(--bg-white);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 1rem;
    font-family: var(--font-sans);
    font-size: 0.72rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    opacity: 0;
    transform: translateY(100%);
    will-change: transform, opacity;
    transition:
      transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;

    span,
    svg {
      opacity: 0;
      transform: translateY(8px);
      transition:
        transform 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.08s,
        opacity 0.35s ease 0.08s;
    }

    @media (hover: none) {
      display: none;
    }
  `,
  StatCell: styled(Link)`
    position: relative;
    overflow: hidden;
    padding: 1.35rem 1.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.75rem;
    text-decoration: none;
    color: inherit;
    border-right: 1px solid var(--color-border-light);

    &:last-of-type {
      border-right: none;
    }

    &:hover .stat-hover-overlay,
    &:focus-visible .stat-hover-overlay {
      opacity: 1;
      transform: translateY(0);

      span,
      svg {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 576px) {
      border-right: none;
      border-bottom: 1px solid var(--color-border-light);
      flex-direction: row;
      align-items: center;
      padding: 1.15rem 1.25rem;

      &:last-of-type {
        border-bottom: none;
      }
    }
  `,
  StatTop: styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: 0.5rem;
  `,
  StatLabel: styled.span`
    font-family: var(--font-sans);
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--text-secondary);
    opacity: 0.65;
  `,
  StatValue: styled.span`
    font-family: var(--font-serif);
    font-size: 2.15rem;
    font-weight: 500;
    color: var(--text-primary);
    line-height: 1;
    letter-spacing: var(--letter-spacing-tight);
  `,
};

const UserStats = ({ stats }) => {
  if (!stats) return null;

  const items = [
    {
      label: "Orders Placed",
      actionText: "Go to Orders",
      value: stats.totalOrders ?? 0,
      to: ROUTES.ORDERS.LIST,
    },
    {
      label: "Items In Bag",
      actionText: "Go to Bag",
      value: stats.cartItemsCount ?? 0,
      to: ROUTES.CART,
    },
    {
      label: "Saved Items",
      actionText: "Go to Wishlist",
      value: stats.wishlistItemsCount ?? 0,
      to: ROUTES.WISHLIST.BASE,
    },
  ];

  return (
    <S.StatsStrip>
      {items.map((item) => (
        <S.StatCell key={item.label} to={item.to}>
          <S.StatTop>
            <S.StatLabel>{item.label}</S.StatLabel>
            <ArrowUpRight size={14} opacity={0.45} />
          </S.StatTop>
          <S.StatValue>{item.value}</S.StatValue>

          <S.HoverOverlay className="stat-hover-overlay" aria-hidden="true">
            <span>{item.actionText}</span>
            <ArrowRight size={14} />
          </S.HoverOverlay>
        </S.StatCell>
      ))}
    </S.StatsStrip>
  );
};

export default UserStats;

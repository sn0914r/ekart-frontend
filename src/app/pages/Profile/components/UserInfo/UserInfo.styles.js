import styled from "@emotion/styled";
import { Link } from "react-router-dom";

export const SidebarCard = styled.div`
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--color-border-light, #eeeeee);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
`;

export const ProfileHeader = styled.div`
  padding: 2rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const AvatarCircle = styled.div`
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
`;

export const UserName = styled.h2`
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  letter-spacing: var(--letter-spacing-tight);
`;

export const UserMetaList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
`;

export const MetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: var(--text-secondary);
`;

export const Divider = styled.div`
  height: 1px;
  background-color: var(--color-border-light, #eeeeee);
  width: 100%;
`;

export const NavList = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0;
`;

export const NavItem = styled(Link)`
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
`;

export const NavItemLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-sans);
`;

export const LogoutButton = styled.button`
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
`;

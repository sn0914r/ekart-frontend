import styled from "@emotion/styled";
import { Link } from "react-router-dom";

export const SectionWrapper = styled.div`
  width: 100%;
  text-align: left;
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
`;

export const SectionTitle = styled.h2`
  font-family: var(--font-serif);
  font-size: 1.4rem;
  font-weight: 500;
  text-transform: uppercase;
  color: var(--text-primary);
  margin: 0;
  letter-spacing: var(--letter-spacing-tight);
`;

export const ViewAllLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-loose);
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;

  &:hover {
    color: var(--text-primary);
  }
`;

export const OrdersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const CardWrapper = styled.div`
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--color-border-light, #e5e5e5);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transform: translateY(-1px);
  }
`;

export const CardContent = styled.div`
  padding: 1rem 1.25rem;
  flex: 1;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
`;

export const OrderId = styled.span`
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--text-primary);
`;

export const OrderDate = styled.span`
  font-family: var(--font-sans);
  font-size: 0.75rem;
  color: var(--text-secondary);
`;

export const Divider = styled.div`
  height: 1px;
  background-color: var(--color-border-light, #e5e5e5);
  width: 100%;
`;

export const StatusRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 0.75rem 0;
`;

export const StatusGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
`;

export const StatusLabel = styled.span`
  font-family: var(--font-sans);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 700;
  color: var(--text-primary);
`;

export const TotalRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0;
`;

export const ItemCount = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  color: var(--text-primary);
  font-weight: 500;
`;

export const TotalPriceBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
`;

export const TotalLabel = styled.span`
  font-family: var(--font-sans);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 600;
  color: var(--text-secondary);
`;

export const TotalAmount = styled.span`
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
`;

export const FooterLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  background-color: var(--bg-primary, #ffffff);
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-primary);
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--color-subtle-bg, #f9fafb);
  }
`;

export const EmptyCard = styled.div`
  text-align: center;
  padding: 3rem 1.5rem;
  border: 1px dashed var(--color-border-light, #eeeeee);
  border-radius: 8px;
  background-color: var(--color-subtle-bg, #f9f9f9);
  color: var(--text-secondary);
  font-size: 0.9rem;

  p {
    margin-bottom: 1rem;
    color: var(--text-secondary);
  }

  a {
    color: var(--color-black);
    text-decoration: underline;
    text-transform: uppercase;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    font-weight: 600;
  }
`;

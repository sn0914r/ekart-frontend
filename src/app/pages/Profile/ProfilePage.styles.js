import styled from "@emotion/styled";
import { Link } from "react-router-dom";

export const PageWrapper = styled.div`
  padding: 4rem 0;
  min-height: 80vh;
  min-height: 80dvh;
  background-color: var(--bg-primary);

  @media (max-width: 991px) {
    padding: 2rem 0;
  }
`;

export const BackLinkWrapper = styled.div`
  margin-bottom: 1rem;

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    cursor: pointer;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: #000000;
    }
  }
`;

export const PageTitle = styled.h1`
  font-family: var(--font-serif);
  font-size: 2.5rem;
  margin-bottom: 2.5rem;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  color: var(--text-primary);

  @media (max-width: 576px) {
    font-size: 1.75rem;
    margin-bottom: 1.5rem;
    word-wrap: break-word;
  }
`;

export const ErrorStateCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  padding: 3rem 2rem;
  border: 1px dashed var(--color-subtle-border);
  background-color: var(--color-subtle-bg);
  border-radius: 8px;
  width: 100%;
`;

export const ErrorMessage = styled.p`
  font-size: 0.95rem;
  color: var(--color-error);
  margin: 0;
`;

export const RetryButton = styled.button`
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-loose);
  padding: 0.75rem 1.5rem;
  border: 1px solid var(--color-black);
  background-color: var(--color-black);
  color: var(--color-white);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--color-black-hover);
  }
`;

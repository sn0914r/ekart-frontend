import { forwardRef } from "react";
import styled from "@emotion/styled";
import { AlertTriangle } from "lucide-react";

const S = {
  FormGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    position: relative;
    width: 100%;
  `,
  Label: styled.label`
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-weight: 700;
    color: var(--text-primary);
  `,
  InputWrapper: styled.div`
    position: relative;
    display: flex;
    align-items: center;
  `,
  InputIcon: styled.div`
    position: absolute;
    left: 0;
    color: ${(props) =>
      props.$hasError ? "var(--color-error)" : "var(--color-muted)"};
    transition: color 0.3s ease;
    display: flex;
    align-items: center;
  `,
  StyledInput: styled.input`
    width: 100%;
    border: none;
    border-bottom: 1px solid
      ${(props) =>
        props.$hasError ? "var(--color-error)" : "var(--color-border-light)"};
    padding: 0.75rem 0 0.75rem 2.5rem;
    font-family: var(--font-sans);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.3s ease;
    background: transparent;
    color: var(--text-primary);

    &:focus {
      border-bottom-color: var(--color-black);
    }

    &::placeholder {
      color: var(--color-muted);
    }

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-background-clip: text;
      -webkit-text-fill-color: var(--text-primary);
      transition: background-color 5000s ease-in-out 0s;
    }
  `,
  ErrorMessage: styled.div`
    font-size: 0.75rem;
    color: var(--color-error);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
    animation: fadeIn 0.3s ease;

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-5px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
};

export const Field = forwardRef(
  ({ label, icon: Icon, error, ...props }, ref) => {
    const hasError = Boolean(error);

    return (
      <S.FormGroup>
        {label && <S.Label>{label}</S.Label>}
        <S.InputWrapper>
          {Icon && (
            <S.InputIcon $hasError={hasError}>
              <Icon size={18} strokeWidth={1.5} />
            </S.InputIcon>
          )}
          <S.StyledInput ref={ref} $hasError={hasError} {...props} />
        </S.InputWrapper>
        {error && (
          <S.ErrorMessage>
            <AlertTriangle size={12} /> {error.message}
          </S.ErrorMessage>
        )}
      </S.FormGroup>
    );
  },
);

export const AuthInput = Field;
export default Field;

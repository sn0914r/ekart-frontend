import { useEffect } from "react";
import styled from "@emotion/styled";
import { X } from "lucide-react";
import Portal from "@utils/Portal";

const S = {
  ModalOverlay: styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    background-color: var(--color-dark-overlay-heavy, rgba(0, 0, 0, 0.4));
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    padding: 1rem;
  `,
  ModalContainer: styled.div`
    background: #ffffff;
    border: 1px solid #eee;
    border-radius: 4px;
    width: 100%;
    max-width: ${(props) => props.$maxWidth || "500px"};
    position: relative;
    display: flex;
    flex-direction: column;
    max-height: 90vh;
    max-height: 90dvh;
    box-shadow: 0 4px 6px var(--color-shadow-soft);
  `,
  ModalHeader: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid #eee;
  `,
  ModalTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    margin: 0;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  `,
  CloseButton: styled.button`
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s ease;

    &:hover {
      color: var(--color-error);
    }
  `,
  ModalBody: styled.div`
    padding: 1.5rem;
    overflow-y: auto;
    flex-grow: 1;
  `,
  ModalFooter: styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    padding: 1.5rem;
    border-top: 1px solid #eee;
    background-color: #f9f9f9;
  `,
};

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  maxWidth,
  hideCloseButton,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <Portal wrapperId="ekart-modal-portal">
      <S.ModalOverlay onClick={handleOverlayClick}>
        <S.ModalContainer $maxWidth={maxWidth}>
          <S.ModalHeader>
            <S.ModalTitle>{title}</S.ModalTitle>
            {!hideCloseButton && (
              <S.CloseButton onClick={onClose} aria-label="Close modal">
                <X size={24} />
              </S.CloseButton>
            )}
          </S.ModalHeader>

          <S.ModalBody>{children}</S.ModalBody>

          {footer && <S.ModalFooter>{footer}</S.ModalFooter>}
        </S.ModalContainer>
      </S.ModalOverlay>
    </Portal>
  );
};

export default Modal;

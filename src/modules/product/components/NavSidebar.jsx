import { useEffect } from "react";
import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

const S = {
  Sidebar: styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    background-color: var(--bg-primary);
    z-index: 1050;
    transform: ${(props) =>
      props.$isOpen ? "translateX(0)" : "translateX(100%)"};
    transition: transform 0.5s cubic-bezier(0.77, 0, 0.175, 1);
    display: flex;
    flex-direction: column;
    padding: 2rem 1.5rem;
  `,
  SidebarHeader: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3rem;
  `,
  SidebarBrand: styled.span`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  `,
  SidebarCloseButton: styled.button`
    background: none;
    border: none;
    cursor: pointer;
    color: var(--text-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  `,
  SidebarLink: styled(Link)`
    font-family: var(--font-serif);
    font-size: 2rem;
    color: var(--text-primary);
    text-decoration: none;
    padding: 1rem 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }
  `,
};

const NavSidebar = ({ isOpen, onClose, navLinks = [], user }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  return (
    <S.Sidebar $isOpen={isOpen}>
      <S.SidebarHeader>
        <S.SidebarBrand>eKart</S.SidebarBrand>
        <S.SidebarCloseButton onClick={onClose} aria-label="Close menu">
          <X size={24} strokeWidth={1.5} />
        </S.SidebarCloseButton>
      </S.SidebarHeader>

      {navLinks.map((link) => (
        <S.SidebarLink
          key={link.name}
          to={link.path}
          onClick={() => {
            onClose();
            if (link.name === "Collections") {
              setTimeout(() => {
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 300);
            }
          }}
        >
          {link.name}
        </S.SidebarLink>
      ))}

      <S.SidebarLink to="/profile" onClick={onClose}>
        {user ? "Profile" : "Login"}
      </S.SidebarLink>
    </S.Sidebar>
  );
};

export default NavSidebar;

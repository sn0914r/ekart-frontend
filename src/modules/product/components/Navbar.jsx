import { useState, useEffect } from "react";
import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  User,
  Menu as MenuIcon,
  Heart,
} from "lucide-react";
import useAuthStore from "@app/authStore";
import { ROUTES } from "@constants/routes";
import { useCart } from "@modules/cart/hooks";
import { useWishlist } from "@modules/wishlist/hooks";
import NavSearch from "./NavSearch";
import NavSidebar from "./NavSidebar";

const S = {
  Nav: styled.nav`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    padding: ${(props) => (props.$isScrolled ? "1rem 0" : "2.2rem 0")};
    background-color: ${(props) =>
      props.$isScrolled ? "rgba(255, 255, 255, 0.95)" : "transparent"};
    border-bottom: ${(props) =>
      props.$isSearchOpen
        ? "1px solid #000"
        : props.$isScrolled
          ? "var(--border-fine, #e5e5e5)"
          : "none"};
    transition: all 0.6s cubic-bezier(0.19, 1, 0.22, 1);
    backdrop-filter: ${(props) => (props.$isScrolled ? "blur(10px)" : "none")};
  `,
  Brand: styled(Link)`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin: 0;
    cursor: pointer;
    color: ${(props) =>
      props.$isScrolled ? "var(--text-primary)" : "#ffffff"};
    mix-blend-mode: ${(props) => (props.$isScrolled ? "normal" : "difference")};
    text-decoration: none;
    transition: color 0.4s ease;
    z-index: 10;
  `,
  NavbarAnchor: styled(Link)`
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: ${(props) =>
      props.$isScrolled ? "var(--text-primary)" : "#ffffff"};
    mix-blend-mode: ${(props) => (props.$isScrolled ? "normal" : "difference")};
    text-decoration: none;
    opacity: 0.7;
    transition: all 0.3s ease;

    &:hover {
      opacity: 1;
      transform: translateY(-1px);
    }
  `,
  ActionBtn: styled(Link)`
    background: none;
    border: none;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    cursor: pointer;
    padding: 0;
    color: ${(props) =>
      props.$isScrolled ? "var(--text-primary)" : "#ffffff"};
    mix-blend-mode: ${(props) => (props.$isScrolled ? "normal" : "difference")};
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.7;
    }
  `,
  ActionBtnButton: styled.button`
    background: none;
    border: none;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    cursor: pointer;
    padding: 0;
    color: ${(props) =>
      props.$isScrolled ? "var(--text-primary)" : "#ffffff"};
    mix-blend-mode: ${(props) => (props.$isScrolled ? "normal" : "difference")};
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.7;
    }
  `,
  IconWrapper: styled.div`
    position: relative;
    display: flex;
  `,
  Badge: styled.span`
    position: absolute;
    top: -8px;
    right: -8px;
    font-size: 9px;
    font-weight: 700;
    background-color: ${(props) =>
      props.$isScrolled ? "var(--text-primary)" : "#ffffff"};
    color: ${(props) =>
      props.$isScrolled ? "#ffffff" : "var(--text-primary)"};
    border-radius: 50%;
    width: 16px;
    height: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  `,
  MobileIconButton: styled.button`
    background: none;
    border: none;
    color: ${(props) =>
      props.$isScrolled
        ? "var(--text-primary)"
        : "var(--text-on-dark, #ffffff)"};
    mix-blend-mode: ${(props) => (props.$isScrolled ? "normal" : "difference")};
    padding: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
};

const NAV_LINKS = [
  { name: "Collections", path: "/" },
  { name: "Orders", path: ROUTES.ORDERS.LIST },
  { name: "Cart", path: ROUTES.CART },
  { name: "Wishlist", path: ROUTES.WISHLIST.BASE },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const user = useAuthStore((state) => state.user);
  const { totalCartItemsCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <NavSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <NavSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
        user={user}
      />

      <S.Nav
        $isScrolled={isScrolled}
        $isSearchOpen={isSearchOpen}
        aria-label="Main Navigation"
      >
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            {/* Left: Brand */}
            <div className="d-flex align-items-center">
              <S.Brand to="/" $isScrolled={isScrolled}>
                eKart
              </S.Brand>
            </div>

            {/* Center: Desktop Nav Links */}
            <div className="d-none d-md-flex align-items-center gap-4 gap-lg-5">
              {NAV_LINKS.map((link) => (
                <S.NavbarAnchor
                  key={link.name}
                  to={link.path}
                  $isScrolled={isScrolled}
                  onClick={() => {
                    if (link.name === "Collections") {
                      if (window.location.hash === "#products") {
                        document
                          .getElementById("products")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }
                    }
                  }}
                >
                  {link.name}
                </S.NavbarAnchor>
              ))}
            </div>

            {/* Right: Actions */}
            <div className="d-flex align-items-center gap-4">
              {/* Search Toggle */}
              <S.ActionBtnButton
                type="button"
                $isScrolled={isScrolled}
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label="Search"
              >
                <Search size={18} strokeWidth={1.5} />
              </S.ActionBtnButton>

              {/* Wishlist Icon */}
              <S.ActionBtn
                to={ROUTES.WISHLIST.BASE}
                $isScrolled={isScrolled}
                className="d-none d-md-flex"
                aria-label="Wishlist"
              >
                <S.IconWrapper>
                  <Heart size={18} strokeWidth={1.5} />
                  {wishlist.length > 0 && (
                    <S.Badge $isScrolled={isScrolled}>
                      {wishlist.length}
                    </S.Badge>
                  )}
                </S.IconWrapper>
              </S.ActionBtn>

              {/* Cart Icon */}
              <S.ActionBtn
                to={ROUTES.CART}
                $isScrolled={isScrolled}
                className="d-none d-md-flex"
                aria-label="Cart"
              >
                <S.IconWrapper>
                  <ShoppingBag size={18} strokeWidth={1.5} />
                  {totalCartItemsCount > 0 && (
                    <S.Badge $isScrolled={isScrolled}>
                      {totalCartItemsCount}
                    </S.Badge>
                  )}
                </S.IconWrapper>
              </S.ActionBtn>

              {/* Profile / Auth Link */}
              <S.ActionBtn
                to={ROUTES.PROFILE}
                $isScrolled={isScrolled}
                className="d-none d-md-flex"
                aria-label="Account"
              >
                <User size={18} strokeWidth={1.5} />
                <span>{user ? user.name?.split(" ")[0] : "Login"}</span>
              </S.ActionBtn>

              {/* Mobile Menu Button */}
              <S.MobileIconButton
                type="button"
                $isScrolled={isScrolled}
                onClick={() => setIsMobileMenuOpen(true)}
                className="d-md-none"
                aria-label="Open Menu"
              >
                <MenuIcon size={22} strokeWidth={1.5} />
              </S.MobileIconButton>
            </div>
          </div>
        </div>
      </S.Nav>
    </>
  );
};

export default Navbar;

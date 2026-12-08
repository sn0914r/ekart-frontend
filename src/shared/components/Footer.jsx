import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { ROUTES } from "@constants/routes";

const S = {
  FooterWrapper: styled.footer`
    background-color: #000000;
    color: #ffffff;
    padding: 8rem 0 4rem;
    text-align: center;
    margin-top: 8rem;
  `,
  FooterBrand: styled.h2`
    font-family: var(--font-serif);
    font-size: 15vw;
    line-height: 0.8;
    margin-bottom: 4rem;
    text-transform: uppercase;
    letter-spacing: -0.05em;
    font-weight: 700;
    color: #ffffff;

    @media (max-width: 768px) {
      font-size: 20vw;
    }
  `,
  FooterLink: styled(Link)`
    color: #ffffff;
    text-decoration: none;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-weight: 600;
    opacity: 0.6;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 1;
    }
  `,
  Github: styled.div`
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    opacity: 0.4;
    margin-top: 4rem;
  `,
  GithubLink: styled.a`
    color: #ffffff;
    text-underline-offset: 6px;
    text-decoration: underline;
  `,
};

const Footer = () => {
  return (
    <S.FooterWrapper>
      <div className="container">
        <S.FooterBrand>eKart</S.FooterBrand>

        <div className="d-flex flex-column flex-md-row justify-content-center gap-4 gap-md-5 py-4 border-top border-bottom border-white border-opacity-10 mb-5">
          <S.FooterLink
            to="/#products"
            onClick={() => {
              if (window.location.hash === "#products") {
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            Collections
          </S.FooterLink>
          <S.FooterLink to={ROUTES.CART}>Cart</S.FooterLink>
          <S.FooterLink to={ROUTES.WISHLIST.BASE}>Wishlist</S.FooterLink>
        </div>

        <S.Github>
          made by{" "}
          <S.GithubLink
            href="https://github.com/sn0914r"
            target="_blank"
            rel="noopener noreferrer"
          >
            sn0914r
          </S.GithubLink>
        </S.Github>
      </div>
    </S.FooterWrapper>
  );
};

export default Footer;

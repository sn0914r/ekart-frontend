import styled from "@emotion/styled";

const S = {
  CatalogHeader: styled.div`
    margin: 3rem 0;
    text-align: center;
  `,
  Subtitle: styled.p`
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    font-weight: 600;
    margin-bottom: 1.5rem;
    color: var(--text-primary);
  `,
  Title: styled.h2`
    font-family: var(--font-serif);
    font-size: 3rem;
    color: var(--text-primary);

    @media (max-width: 768px) {
      font-size: 2rem;
    }
  `,
};

const CatalogHeader = ({
  title = "Our Products",
  subtitle = "Curated Selection",
}) => {
  return (
    <S.CatalogHeader>
      <S.Subtitle>{subtitle}</S.Subtitle>
      <S.Title id="products">{title}</S.Title>
    </S.CatalogHeader>
  );
};

export default CatalogHeader;


import styled from "@emotion/styled";

const S = {
  Header: styled.div`
    margin-bottom: 2rem;
    text-align: left;
    width: 100%;

    @media (min-width: 768px) {
      margin-bottom: 3.5rem;
    }
  `,
  Title: styled.h1`
    font-family: var(--font-serif);
    font-size: 2rem;
    letter-spacing: -0.02em;
    margin-bottom: 1rem;
    color: var(--text-primary);

    @media (min-width: 768px) {
      font-size: 3rem;
    }
  `,
  Subtitle: styled.p`
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.6;
  `,
};

const AuthHeader = ({ title, subtitle }) => {
  return (
    <S.Header>
      <S.Title>{title}</S.Title>
      {subtitle && <S.Subtitle>{subtitle}</S.Subtitle>}
    </S.Header>
  );
};

export default AuthHeader;

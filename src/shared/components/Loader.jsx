import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

const reveal = keyframes`
  0% { 
    opacity: 0; 
    transform: translateY(10px) skewY(2deg);
    filter: blur(4px);
  }
  100% { 
    opacity: 1; 
    transform: translateY(0) skewY(0);
    filter: blur(0);
  }
`;

const linePulse = keyframes`
  0% { transform: scaleX(0); transform-origin: left; }
  50% { transform: scaleX(1); transform-origin: left; }
  50.1% { transform: scaleX(1); transform-origin: right; }
  100% { transform: scaleX(0); transform-origin: right; }
`;

const S = {
  LoaderWrapper: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    padding: 4rem 0;
    width: 100%;
  `,
  BrandText: styled.h2`
    font-family: var(--font-serif);
    font-size: clamp(2rem, 8vw, 6rem);
    text-transform: uppercase;
    letter-spacing: 0.3em;
    color: #000000;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    margin-bottom: 1rem;
  `,
  Letter: styled.span`
    display: inline-block;
    animation: ${reveal} 1.2s cubic-bezier(0.19, 1, 0.22, 1) forwards infinite
      alternate;
    animation-delay: ${(props) => props.$delay}s;
  `,
  Underline: styled.div`
    width: 100%;
    height: 1px;
    background-color: #000000;
    margin: 0 auto;
    animation: ${linePulse} 1.5s infinite ease-in-out;
  `,
};

const Loader = () => {
  const text = "LOADING ...";

  return (
    <S.LoaderWrapper>
      <S.BrandText>
        {text.split("").map((char, i) => (
          <S.Letter key={i} $delay={i * 0.1}>
            {char}
          </S.Letter>
        ))}
      </S.BrandText>
      <S.Underline />
    </S.LoaderWrapper>
  );
};

export default Loader;

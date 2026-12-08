import styled from "@emotion/styled";

const S = {
  HeaderContainer: styled.div`
    margin-bottom: 2rem;
  `,
  FormTitle: styled.h1`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    color: var(--text-primary);
    margin-bottom: 0.5rem;

    @media (min-width: 768px) {
      font-size: 2rem;
    }
  `,
};

const ShippingAddressHeader = () => {
  return (
    <S.HeaderContainer>
      <S.FormTitle>Add Shipping Address</S.FormTitle>
    </S.HeaderContainer>
  );
};

export default ShippingAddressHeader;

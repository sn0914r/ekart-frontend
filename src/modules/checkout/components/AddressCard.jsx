import styled from "@emotion/styled";

const S = {
  CheckLabel: styled.label`
    display: block;
    cursor: pointer;
    position: relative;
    transition: all 0.3s ease;
    height: 100%;
  `,
  RadioInput: styled.input`
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
  `,
  CardWrapper: styled.div`
    border: 1px solid ${(props) => (props.$isSelected ? "#000" : "#e0e0e0")};
    border-radius: 8px;
    padding: 1.5rem;
    height: 100%;
    position: relative;
    transition: all 0.2s ease;
    background-color: ${(props) => (props.$isSelected ? "#fafafa" : "#fff")};
    box-shadow: ${(props) =>
      props.$isSelected ? "0 4px 12px rgba(0, 0, 0, 0.05)" : "none"};

    &:hover {
      border-color: ${(props) => (props.$isSelected ? "#000" : "#ccc")};
    }

    &::after {
      content: "✓";
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 24px;
      height: 24px;
      background: #000;
      color: #fff;
      border-radius: 50%;
      display: ${(props) => (props.$isSelected ? "flex" : "none")};
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }
  `,
  Name: styled.h4`
    font-family: var(--font-serif);
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    color: var(--text-primary);
  `,
  AddressText: styled.p`
    color: var(--text-secondary);
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 0.25rem;
  `,
};

const AddressCard = ({ address, isSelected, onSelect }) => {
  const { id, name, address: add, city, state, country, pincode } = address;

  return (
    <S.CheckLabel>
      <S.RadioInput
        type="radio"
        name="address"
        value={id}
        checked={isSelected}
        onChange={() => onSelect(address)}
      />
      <S.CardWrapper $isSelected={isSelected}>
        <S.Name>{name}</S.Name>
        <S.AddressText className="text-truncate">{add}</S.AddressText>
        <S.AddressText>
          {city}, {state} - {pincode}
        </S.AddressText>
        <S.AddressText>{country}</S.AddressText>
      </S.CardWrapper>
    </S.CheckLabel>
  );
};

export default AddressCard;

import styled from "@emotion/styled";
import AddressCard from "./AddressCard";
import Button from "@shared/components/Button";

const S = {
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    text-transform: uppercase;
    letter-spacing: -0.01em;
  `,
  AddressGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
  `,
};

const AddressSelection = ({
  addresses,
  selectedAddress,
  onSelectAddress,
  onAddAddress,
}) => {
  return (
    <div>
      <S.SectionTitle>Select Delivery Address</S.SectionTitle>

      {addresses.length > 0 ? (
        <S.AddressGrid>
          {addresses.map((add) => (
            <AddressCard
              key={add.id}
              address={add}
              isSelected={selectedAddress?.id === add.id}
              onSelect={onSelectAddress}
            />
          ))}
        </S.AddressGrid>
      ) : (
        <div className="alert alert-warning mb-4">
          No addresses found. Please add a shipping address to proceed.
        </div>
      )}
      <Button onClick={onAddAddress}>Add Address</Button>
    </div>
  );
};

export default AddressSelection;

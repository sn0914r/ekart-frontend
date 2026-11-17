import styled from "@emotion/styled";
import { MapPin, User, Phone } from "lucide-react";

const S = {
  ContentCard: styled.div`
    background: var(--color-subtle-bg, #f9f9f9);
    border: 1px solid var(--color-border-light, #eee);
    border-radius: 4px;
    padding: 2rem;
    margin-bottom: 2rem;
  `,
  SectionTitle: styled.h2`
    font-family: var(--font-serif);
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--color-border-light, #eee);
    padding-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;

    @media (min-width: 768px) {
      font-size: 1.5rem;
    }
  `,
  TitleGroup: styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: 1;
    min-width: 200px;
  `,
  TitleIcon: styled.span`
    color: var(--text-primary);
    display: flex;
  `,
  InfoBlockRow: styled.div`
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.5rem;

    &:last-child {
      margin-bottom: 0;
    }
  `,
  InfoIconWrapper: styled.div`
    color: var(--text-secondary);
    display: flex;
    padding-top: 0.15rem;
  `,
  InfoTextGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  `,
  InfoLabel: styled.div`
    font-size: 0.85rem;
    color: var(--text-secondary);
  `,
  InfoValue: styled.div`
    font-size: 0.95rem;
    color: var(--text-primary);
    line-height: 1.6;
  `,
};

const DeliveryInfo = ({ shippingAddress }) => {
  if (!shippingAddress) return null;

  return (
    <S.ContentCard>
      <S.SectionTitle>
        <S.TitleGroup>
          <S.TitleIcon>
            <MapPin size={24} />
          </S.TitleIcon>
          Delivery Information
        </S.TitleGroup>
      </S.SectionTitle>

      <S.InfoBlockRow>
        <S.InfoIconWrapper>
          <User size={16} />
        </S.InfoIconWrapper>
        <S.InfoTextGroup>
          <S.InfoLabel>Recipient Name</S.InfoLabel>
          <S.InfoValue>{shippingAddress.name}</S.InfoValue>
        </S.InfoTextGroup>
      </S.InfoBlockRow>

      <S.InfoBlockRow>
        <S.InfoIconWrapper>
          <MapPin size={16} />
        </S.InfoIconWrapper>
        <S.InfoTextGroup>
          <S.InfoLabel>Delivery Address</S.InfoLabel>
          <S.InfoValue>
            {shippingAddress.address}
            <br />
            {shippingAddress.city}, {shippingAddress.state}
            <br />
            {shippingAddress.country} - {shippingAddress.pincode}
          </S.InfoValue>
        </S.InfoTextGroup>
      </S.InfoBlockRow>

      <S.InfoBlockRow>
        <S.InfoIconWrapper>
          <Phone size={16} />
        </S.InfoIconWrapper>
        <S.InfoTextGroup>
          <S.InfoLabel>Contact Number</S.InfoLabel>
          <S.InfoValue>{shippingAddress.phone}</S.InfoValue>
        </S.InfoTextGroup>
      </S.InfoBlockRow>
    </S.ContentCard>
  );
};

export default DeliveryInfo;


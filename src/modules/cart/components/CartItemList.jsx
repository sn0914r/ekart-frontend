import styled from "@emotion/styled";
import CartItem from "./CartItem";
import { useCart } from "../hooks";

const S = {
  ListContainer: styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
  `,
};

const CartItemList = ({ items }) => {
  const { increaseQty, decreaseQty, removeItem, isMutating } = useCart();

  return (
    <S.ListContainer>
      {items.map((item) => (
        <CartItem
          key={item.productId}
          item={item}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          removeFromCart={removeItem}
          isMutating={isMutating}
        />
      ))}
    </S.ListContainer>
  );
};

export default CartItemList;

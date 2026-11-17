import EmptyState from "@shared/components/EmptyState";
import { ROUTES } from "@constants/routes";

const CartEmpty = () => {
  return (
    <EmptyState
      watermark="EMPTY"
      title="Cart is Empty"
      description="Add products to your cart and start shopping."
      actionText="Start Shopping"
      actionLink={ROUTES.HOME}
    />
  );
};

export default CartEmpty;

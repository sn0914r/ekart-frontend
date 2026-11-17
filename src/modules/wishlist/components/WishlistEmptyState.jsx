import EmptyState from "@shared/components/EmptyState";
import { ROUTES } from "@constants/routes";

const WishlistEmptyState = () => {
  return (
    <EmptyState
      watermark="EMPTY"
      title="Wishlist is Empty"
      description="Save products you love and find them here."
      actionText="Start Shopping"
      actionLink={ROUTES.HOME}
    />
  );
};

export default WishlistEmptyState;

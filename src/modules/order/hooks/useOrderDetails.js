import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "@lib/toast";
import { useGetOrderQuery, useUpdateOrderMutation } from "../order.query";
import { formatDate } from "../utils/formatDate";

export const useOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error, isError, refetch } = useGetOrderQuery(id);
  const updateOrderMutation = useUpdateOrderMutation();

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const order = data?.data;

  const executeCancel = () => {
    updateOrderMutation.mutate(
      { id, orderStatus: "CANCELLED" },
      {
        onSuccess: () => {
          const isPaid = order?.paymentStatus === "PAID";
          toast.success(
            isPaid
              ? "Order cancelled and refund initiated successfully"
              : "Order cancelled successfully",
          );
          setIsCancelModalOpen(false);
        },
        onError: (err) => {
          toast.error(err.message || "Failed to cancel order");
          setIsCancelModalOpen(false);
        },
      },
    );
  };

  const isPending = order?.shippingStatus === "PENDING";
  const taxAmount = 0;
  const shippingFee = 0;

  const handleRetryPayment = () => {
    if (!order) return;
    navigate("/checkout/payment", { state: { orderId: order._id } });
  };

  return {
    id,
    order,
    isLoading,
    error,
    isError,
    refetch,
    isCancelModalOpen,
    setIsCancelModalOpen,
    formatDate,
    executeCancel,
    isPending,
    taxAmount,
    shippingFee,
    isUpdatingOrder: updateOrderMutation.isPending,
    handleRetryPayment,
  };
};

export default useOrderDetails;

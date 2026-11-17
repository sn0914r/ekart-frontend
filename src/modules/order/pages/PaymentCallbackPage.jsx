import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "@lib/toast";
import { useClearCartMutation } from "@modules/cart/cart.query";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const S = {
  Container: styled.div`
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 1rem;
    background: var(--bg-primary, #ffffff);
    color: var(--text-primary, #000000);
  `,
  Spinner: styled.div`
    width: 48px;
    height: 48px;
    border: 3px solid var(--color-black, #000000);
    border-top: 3px solid transparent;
    border-radius: 50%;
    animation: ${spin} 0.8s linear infinite;
  `,
  Message: styled.p`
    font-family: var(--font-sans);
    opacity: 0.7;
    font-size: 0.95rem;
  `,
};

const PaymentCallbackPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { mutate: mutateCart } = useClearCartMutation();

  useEffect(() => {
    const orderId = searchParams.get("order_id");
    const cfOrderId = searchParams.get("cf_order_id");
    const orderStatus = searchParams.get("order_status");

    if (!orderId) {
      toast.error("Payment callback missing order info");
      navigate("/", { replace: true });
      return;
    }

    if (orderStatus === "PAID") {
      mutateCart();
      navigate("/orders/success", {
        replace: true,
        state: {
          orderId,
          razorpayPaymentId: cfOrderId || orderId,
        },
      });
    } else {
      toast.error(`Payment ${orderStatus?.toLowerCase() || "failed"}`);
      navigate("/checkout", { replace: true });
    }
  }, [searchParams, navigate, mutateCart]);

  return (
    <S.Container>
      <S.Spinner />
      <S.Message>Verifying your payment...</S.Message>
    </S.Container>
  );
};

export default PaymentCallbackPage;


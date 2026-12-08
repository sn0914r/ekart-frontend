import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "@lib/toast";

export const applyFormErrors = (error, setError, fallbackMessage) => {
  if (error?.validationErrors?.length && setError) {
    error.validationErrors.forEach(({ field, message }) => {
      setError(field, { message });
    });
  } else {
    toast.error(error?.message || fallbackMessage);
  }
};

// INFO: Reusable countdown timer hook that automatically redirects to targetRoute when countdown reaches 0.

export const useCountdownRedirect = (
  isActive,
  targetRoute = "/",
  initialSeconds = 10,
) => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(initialSeconds);

  useEffect(() => {
    if (!isActive) return;

    if (countdown <= 0) {
      navigate(targetRoute);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, countdown, targetRoute, navigate]);

  const resetCountdown = (seconds = initialSeconds) => {
    setCountdown(seconds);
  };

  return { countdown, resetCountdown };
};

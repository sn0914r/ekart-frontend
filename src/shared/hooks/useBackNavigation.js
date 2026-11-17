import { useNavigate } from "react-router-dom";
import { ROUTES } from "@constants/routes";

/**
 * Intelligent contextual back navigation hook.
 * Navigates back in history if internal navigation exists in the current session.
 * Otherwise, falls back to the specified fallback route.
 *
 * @param {string} fallback - The fallback route (default: ROUTES.HOME)
 * @returns {() => void} goBack handler
 */
export const useBackNavigation = (fallback = ROUTES.HOME) => {
  const navigate = useNavigate();
  const cleanFallback =
    typeof fallback === "string" ? fallback.replace(/\/\*$/, "") || "/" : fallback;

  return () => {
    if (window.history.state && typeof window.history.state.idx === "number" && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate(cleanFallback);
    }
  };
};

export default useBackNavigation;


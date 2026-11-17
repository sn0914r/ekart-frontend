import { create } from "zustand";
import { persist } from "zustand/middleware";

const INITIAL_STATE = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  role: "",
};

const decodeToken = (token) => {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length < 2) return null;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join(""),
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

const useAuthStore = create(
  persist(
    (set) => ({
      ...INITIAL_STATE,
      isHydrated: false,

      setAuth: (accessToken) => {
        const payload = decodeToken(accessToken);

        if (!payload) {
          set({ ...INITIAL_STATE, isHydrated: true });
          return;
        }

        set({
          accessToken,
          user: {
            id: payload.userId,
            email: payload.email,
            name: payload.name,
          },
          role: payload.role || "user",
          isAuthenticated: true,
          isHydrated: true,
        });
      },

      clearAuth: () => {
        set({ ...INITIAL_STATE, isHydrated: true });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({ accessToken: state.accessToken }),
      onRehydrateStorage: () => (state) => {
        state?.setAuth(state.accessToken);
      },
    },
  ),
);

export default useAuthStore;

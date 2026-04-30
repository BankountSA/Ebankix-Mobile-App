// store/sessionStore.js
import { create } from 'zustand';

export const useSessionStore = create((set) => ({
  sessionExpired: false,
  expireSession: () => set({ sessionExpired: true }),
  resetSession: () => set({ sessionExpired: false }),
}));

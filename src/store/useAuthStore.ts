import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  email: string | null
  setTokens: (accessToken: string, refreshToken: string) => void
  setAuth: (accessToken: string, refreshToken: string, email: string) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      email: null,
      setTokens: (accessToken, refreshToken) => set({ accessToken, refreshToken }),
      setAuth: (accessToken, refreshToken, email) => set({ accessToken, refreshToken, email }),
      clearAuth: () => set({ accessToken: null, refreshToken: null, email: null }),
    }),
    {
      name: 'lions-cheer-auth',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
)

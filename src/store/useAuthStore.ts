import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

/**
 * 인증 상태 (Zustand)
 * - accessToken: API 호출 시 Authorization 헤더에 사용
 * - refreshToken: accessToken 만료(401) 시 재발급에 사용
 * - persist + sessionStorage: 새로고침해도 로그인 유지, 브라우저 탭을 닫으면 삭제
 */
interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  email: string | null
  // 토큰만 갱신 (재발급 시)
  setTokens: (accessToken: string, refreshToken: string) => void
  // 로그인 성공 시 토큰과 이메일 저장
  setAuth: (accessToken: string, refreshToken: string, email: string) => void
  // 로그아웃 또는 재발급 실패 시 초기화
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

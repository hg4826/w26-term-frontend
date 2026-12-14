import { axiosInstance } from './axiosInstance'
import type { AuthRequest, SupabaseTokenResponse } from '@/types/api'

// 인증 API 호출 함수 모음 (백엔드 AuthController 와 1:1 대응)
export const authApi = {
  login: async (body: AuthRequest) =>
    (await axiosInstance.post<SupabaseTokenResponse>('/api/v1/auth/login', body)).data,

  signup: async (body: AuthRequest) =>
    (await axiosInstance.post<Record<string, unknown>>('/api/v1/auth/signup', body)).data,

  refresh: async (refreshToken: string) =>
    (await axiosInstance.post<SupabaseTokenResponse>('/api/v1/auth/refresh', { refreshToken })).data,

  logout: async () => {
    await axiosInstance.post('/api/v1/auth/logout')
  },
}

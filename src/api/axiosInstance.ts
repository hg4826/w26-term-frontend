import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/store/useAuthStore'
import { useServerStatusStore } from '@/store/useServerStatusStore'
import type { ErrorResponse, SupabaseTokenResponse } from '@/types/api'

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080').replace(/\/+$/, '')

const SLOW_THRESHOLD_MS = 3000

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean; _slowTimer?: number; _slow?: boolean }

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // Render 콜드 스타트 대응
  headers: { 'Content-Type': 'application/json' },
})

// 인증이 필요 없는 요청용 (refresh 호출 시 인터셉터 재귀 방지)
const plainAxios = axios.create({ baseURL: API_BASE_URL, timeout: 60000 })

function startSlowTimer(config: RetryConfig) {
  config._slowTimer = window.setTimeout(() => {
    config._slow = true
    useServerStatusStore.getState().startSlow()
  }, SLOW_THRESHOLD_MS)
}

function stopSlowTimer(config?: RetryConfig) {
  if (!config) return
  window.clearTimeout(config._slowTimer)
  if (config._slow) {
    config._slow = false
    useServerStatusStore.getState().endSlow()
  }
}

// 요청 인터셉터: Bearer 토큰 자동 주입
axiosInstance.interceptors.request.use((config: RetryConfig) => {
  const { accessToken } = useAuthStore.getState()
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  startSlowTimer(config)
  return config
})

let refreshPromise: Promise<string> | null = null

async function refreshAccessToken(): Promise<string> {
  const { refreshToken, setTokens } = useAuthStore.getState()
  if (!refreshToken) throw new Error('리프레시 토큰이 없습니다.')
  const { data } = await plainAxios.post<SupabaseTokenResponse>('/api/v1/auth/refresh', { refreshToken })
  setTokens(data.access_token, data.refresh_token)
  return data.access_token
}

function forceLogout() {
  useAuthStore.getState().clearAuth()
  if (window.location.pathname !== '/login') {
    window.location.replace('/login')
  }
}

// 응답 인터셉터: 401 → 토큰 재발급 후 원래 요청 재시도
axiosInstance.interceptors.response.use(
  (response) => {
    stopSlowTimer(response.config as RetryConfig)
    return response
  },
  async (error: AxiosError<ErrorResponse>) => {
    const original = error.config as RetryConfig | undefined
    stopSlowTimer(original)

    const isAuthCall = original?.url?.startsWith('/api/v1/auth/')
    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true
      try {
        // 동시에 여러 요청이 401이면 재발급은 한 번만
        refreshPromise ??= refreshAccessToken().finally(() => {
          refreshPromise = null
        })
        const newToken = await refreshPromise
        original.headers.Authorization = `Bearer ${newToken}`
        return axiosInstance(original)
      } catch (refreshError) {
        forceLogout()
        return Promise.reject(refreshError)
      }
    }
    return Promise.reject(error)
  },
)

export function getErrorMessage(error: unknown, fallback = '요청 처리 중 오류가 발생했습니다.'): string {
  if (axios.isAxiosError<ErrorResponse>(error)) {
    if (error.code === 'ECONNABORTED') return '서버 응답 시간이 초과되었습니다. 잠시 후 다시 시도하세요.'
    if (!error.response) return '서버에 연결할 수 없습니다. 네트워크 또는 서버 상태를 확인하세요.'
    return error.response.data?.message ?? fallback
  }
  if (error instanceof Error) return error.message
  return fallback
}

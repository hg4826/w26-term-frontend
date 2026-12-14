import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '@/store/useAuthStore'

// 로그인하지 않았으면 /login 으로 보내고, 원래 가려던 경로(from)를 state 로 전달
export function ProtectedRoute() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const location = useLocation()
  if (!accessToken) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return <Outlet />
}

// 이미 로그인했으면 로그인/회원가입 화면 대신 목록으로 이동
export function GuestRoute() {
  const accessToken = useAuthStore((s) => s.accessToken)
  if (accessToken) return <Navigate to="/" replace />
  return <Outlet />
}

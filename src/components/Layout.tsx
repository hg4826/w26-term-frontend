import { useQueryClient } from '@tanstack/react-query'
import { LogOut } from 'lucide-react'
import { Link, Outlet, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { authApi } from '@/api/authApi'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/useAuthStore'
import { useFilterStore } from '@/store/useFilterStore'

// 로그인 후 공통 레이아웃: 상단 헤더(로고, 이메일, 로그아웃) + 본문(Outlet)
export function Layout() {
  const email = useAuthStore((s) => s.email)
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const resetFilter = useFilterStore((s) => s.reset)
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  // 로그아웃: 서버 세션 종료 시도 → 실패해도 클라이언트 상태/캐시는 모두 초기화
  const handleLogout = async () => {
    try {
      await authApi.logout()
    } catch {
      // 서버 로그아웃 실패와 무관하게 클라이언트 상태는 비운다
    }
    clearAuth()
    resetFilter()
    queryClient.clear()
    toast.success('로그아웃되었습니다.')
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-40 border-b bg-primary text-primary-foreground">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
            <img src="/favicon.svg" alt="" className="size-7 rounded-full bg-white" />
            <span>
              LIONS <span className="font-normal opacity-80">Cheer Song</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm opacity-90 sm:inline">{email}</span>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              <LogOut /> 로그아웃
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

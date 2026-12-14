/**
 * 최상위 컴포넌트
 * - TanStack Query(QueryClientProvider): 서버 상태 캐시
 * - React Router v8(createBrowserRouter): 화면 라우팅
 * - Sonner(Toaster): 성공/실패 알림 토스트
 */
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { Toaster } from 'sonner'
import { Layout } from '@/components/Layout'
import { GuestRoute, ProtectedRoute } from '@/components/ProtectedRoute'
import { ServerWakeBanner } from '@/components/ServerWakeBanner'
import CheerSongCreatePage from '@/pages/CheerSongCreatePage'
import CheerSongDetailPage from '@/pages/CheerSongDetailPage'
import CheerSongListPage from '@/pages/CheerSongListPage'
import LoginPage from '@/pages/LoginPage'
import SignupPage from '@/pages/SignupPage'

// 서버 상태 캐시 설정: 30초 동안은 fresh 로 간주하여 불필요한 재요청을 줄임
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
  },
})

// 라우트 구성
// - GuestRoute: 로그인하지 않은 사용자만 (로그인/회원가입)
// - ProtectedRoute: 로그인한 사용자만 (목록/등록/상세), Layout 으로 공통 헤더 적용
// - 그 외 경로는 목록(/)으로 이동
const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignupPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: '/', element: <CheerSongListPage /> },
          { path: '/cheer-songs/new', element: <CheerSongCreatePage /> },
          { path: '/cheer-songs/:id', element: <CheerSongDetailPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

// 전역 Provider 와 서버 깨우기 배너, 라우터, 토스트를 함께 배치
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ServerWakeBanner />
      <RouterProvider router={router} />
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  )
}

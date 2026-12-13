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

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
  },
})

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

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ServerWakeBanner />
      <RouterProvider router={router} />
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  )
}

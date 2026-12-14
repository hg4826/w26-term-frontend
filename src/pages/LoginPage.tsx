import { useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Loader2 } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { getErrorMessage } from '@/api/axiosInstance'
import { authApi } from '@/api/authApi'
import { AuthCard } from '@/components/AuthCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/store/useAuthStore'

/**
 * 로그인 화면 (UC-3)
 * - POST /api/v1/auth/login → 토큰 2개를 Zustand 에 저장 → 원래 가려던 화면으로 이동
 */
export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const setAuth = useAuthStore((s) => s.setAuth)
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  // TanStack Query useMutation 으로 로그인 요청 상태(isPending)를 관리
  const login = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setAuth(data.access_token, data.refresh_token, email.trim())
      toast.success('로그인되었습니다.')
      navigate(from, { replace: true })
    },
    onError: (e) => setError(getErrorMessage(e, '로그인에 실패했습니다.')),
  })

  // 빈 값 검사 후 로그인 요청
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    if (!email.trim() || !password) {
      setError('이메일과 비밀번호를 입력하세요.')
      return
    }
    login.mutate({ email: email.trim(), password })
  }

  return (
    <AuthCard title="로그인" description="삼성 라이온즈 응원가 관리">
      <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
        <div className="grid gap-2">
          <Label htmlFor="email">이메일</Label>
          <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">비밀번호</Label>
          <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={login.isPending} className="w-full">
          {login.isPending && <Loader2 className="animate-spin" />}
          로그인
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          계정이 없나요?{' '}
          <Link to="/signup" className="font-medium text-primary hover:underline">
            회원가입
          </Link>
        </p>
      </form>
    </AuthCard>
  )
}

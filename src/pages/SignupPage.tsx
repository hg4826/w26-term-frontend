import { useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Loader2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { getErrorMessage } from '@/api/axiosInstance'
import { authApi } from '@/api/authApi'
import { AuthCard } from '@/components/AuthCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

/**
 * 회원가입 화면 (UC-3)
 * - 이메일 형식, 비밀번호 6자 이상, 비밀번호 확인 일치 검사 후 POST /api/v1/auth/signup
 */
export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const signup = useMutation({
    mutationFn: authApi.signup,
    onSuccess: () => {
      toast.success('회원가입이 완료되었습니다. 로그인하세요.')
      navigate('/login', { replace: true })
    },
    onError: (e) => setError(getErrorMessage(e, '회원가입에 실패했습니다.')),
  })

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('올바른 이메일 형식이 아닙니다.')
    if (password.length < 6) return setError('비밀번호는 6자 이상이어야 합니다.')
    if (password !== passwordConfirm) return setError('비밀번호가 일치하지 않습니다.')
    signup.mutate({ email: email.trim(), password })
  }

  return (
    <AuthCard title="회원가입" description="이메일로 새 계정을 만듭니다">
      <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
        <div className="grid gap-2">
          <Label htmlFor="email">이메일</Label>
          <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">비밀번호 (6자 이상)</Label>
          <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="passwordConfirm">비밀번호 확인</Label>
          <Input id="passwordConfirm" type="password" autoComplete="new-password" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={signup.isPending} className="w-full">
          {signup.isPending && <Loader2 className="animate-spin" />}
          회원가입
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          이미 계정이 있나요?{' '}
          <Link to="/login" className="font-medium text-primary hover:underline">
            로그인
          </Link>
        </p>
      </form>
    </AuthCard>
  )
}

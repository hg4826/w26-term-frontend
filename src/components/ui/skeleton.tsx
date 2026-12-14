// shadcn/ui(new-york v4) 구조를 참고해 직접 작성한 UI 컴포넌트: 로딩 중 자리표시자
// (작업 환경에서 shadcn CLI 레지스트리 접속이 차단되어 CLI 대신 수동 작성)
import { cn } from '@/lib/utils'

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="skeleton" className={cn('animate-pulse rounded-md bg-muted', className)} {...props} />
}

export { Skeleton }

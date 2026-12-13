import { Loader2 } from 'lucide-react'
import { useServerStatusStore } from '@/store/useServerStatusStore'

// Render 무료 플랜 콜드 스타트 안내 (요청이 3초 이상 지연될 때)
export function ServerWakeBanner() {
  const pendingSlow = useServerStatusStore((s) => s.pendingSlow)
  if (pendingSlow === 0) return null
  return (
    <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 bg-amber-100 px-4 py-2 text-sm text-amber-900 shadow">
      <Loader2 className="size-4 animate-spin" />
      백엔드 서버를 깨우는 중입니다. 최대 1분 정도 소요될 수 있습니다...
    </div>
  )
}

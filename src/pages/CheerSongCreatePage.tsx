import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { getErrorMessage } from '@/api/axiosInstance'
import { CheerSongForm } from '@/components/CheerSongForm'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useCreateCheerSong } from '@/hooks/useCheerSongs'

/**
 * 응원가 등록 화면 (UC-4)
 * - 공용 폼(CheerSongForm) 제출 → POST /api/v1/cheer-songs → 성공 토스트 후 목록으로 이동
 */
export default function CheerSongCreatePage() {
  const navigate = useNavigate()
  const create = useCreateCheerSong()

  return (
    <div className="grid gap-4">
      <Link to="/" className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> 목록으로
      </Link>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">새 응원가 등록</CardTitle>
        </CardHeader>
        <CardContent>
          <CheerSongForm
            submitLabel="등록"
            pending={create.isPending}
            onCancel={() => navigate('/')}
            onSubmit={(body) =>
              create.mutate(body, {
                onSuccess: () => {
                  toast.success(`${body.playerName} 응원가가 등록되었습니다.`)
                  navigate('/')
                },
                onError: (e) => toast.error(getErrorMessage(e, '등록에 실패했습니다.')),
              })
            }
          />
        </CardContent>
      </Card>
    </div>
  )
}

import { useState } from 'react'
import axios from 'axios'
import { ArrowLeft, Pencil, Trash2, CirclePlay } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import { getErrorMessage } from '@/api/axiosInstance'
import { CheerSongForm } from '@/components/CheerSongForm'
import { PlayerImage } from '@/components/PlayerImage'
import { RatingStars } from '@/components/RatingStars'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useCheerSong, useDeleteCheerSong, useUpdateCheerSong } from '@/hooks/useCheerSongs'

/**
 * 응원가 상세 화면 (UC-2 취미 데이터 세부 내용, UC-5 수정·삭제)
 * - GET /api/v1/cheer-songs/{id}
 * - 유튜브 버튼: "팀명 선수명 응원가" 검색 결과를 새 탭으로 연다.
 * - 수정 버튼: 같은 화면에서 폼으로 전환 → PUT
 * - 삭제 버튼: 확인 다이얼로그 → DELETE → 목록으로 이동
 */
export default function CheerSongDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const { data: song, isPending, isError, error } = useCheerSong(id)
  const update = useUpdateCheerSong(id)
  const remove = useDeleteCheerSong()

  const back = (
    <Link to="/" className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft className="size-4" /> 목록으로
    </Link>
  )

  // 로딩 중: 스켈레톤
  if (isPending) {
    return (
      <div className="grid gap-4">
        {back}
        <Card className="grid gap-6 p-6 md:grid-cols-[280px_1fr]">
          <Skeleton className="aspect-square" />
          <div className="grid content-start gap-3">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-40" />
          </div>
        </Card>
      </div>
    )
  }

  // 오류: 404/400 이면 '찾을 수 없음', 그 외는 오류 메시지
  if (isError || !song) {
    const notFound = axios.isAxiosError(error) && (error.response?.status === 404 || error.response?.status === 400)
    return (
      <div className="grid place-items-center gap-4 rounded-xl border bg-card py-20 text-center">
        <p className="text-lg font-semibold">{notFound ? '응원가를 찾을 수 없습니다.' : '응원가를 불러오지 못했습니다.'}</p>
        {!notFound && <p className="text-sm text-muted-foreground">{getErrorMessage(error)}</p>}
        <Button asChild variant="outline">
          <Link to="/">목록으로 돌아가기</Link>
        </Button>
      </div>
    )
  }

  // 수정 모드: 기존 값으로 폼을 채워서 표시
  if (editing) {
    return (
      <div className="grid gap-4">
        {back}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{song.playerName} 응원가 수정</CardTitle>
          </CardHeader>
          <CardContent>
            <CheerSongForm
              initial={song}
              submitLabel="저장"
              pending={update.isPending}
              onCancel={() => setEditing(false)}
              onSubmit={(body) =>
                update.mutate(body, {
                  onSuccess: () => {
                    toast.success('수정되었습니다.')
                    setEditing(false)
                  },
                  onError: (e) => toast.error(getErrorMessage(e, '수정에 실패했습니다.')),
                })
              }
            />
          </CardContent>
        </Card>
      </div>
    )
  }

  // 유튜브 검색 URL (한글은 encodeURIComponent 로 인코딩)
  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${song.team} ${song.playerName} 응원가`)}`

  // 삭제 확정 시 호출
  const handleDelete = () =>
    remove.mutate(song.id, {
      onSuccess: () => {
        toast.success('삭제되었습니다.')
        navigate('/', { replace: true })
      },
      onError: (e) => toast.error(getErrorMessage(e, '삭제에 실패했습니다.')),
    })

  return (
    <div className="grid gap-4">
      {back}
      <Card className="overflow-hidden py-0">
        <div className="grid md:grid-cols-[320px_1fr]">
          <div className="relative bg-secondary">
            <PlayerImage src={song.imageUrl} alt={song.playerName} className="aspect-square w-full" />
          </div>
          <div className="grid content-start gap-5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="grid gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-primary px-2 py-0.5 text-lg font-bold text-primary-foreground">
                    No.{song.backNumber}
                  </span>
                  <h1 className="text-2xl font-bold">{song.playerName}</h1>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{song.team}</span>
                  <Badge variant="secondary">{song.playerPosition}</Badge>
                </div>
                <RatingStars value={song.rating} size="md" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                  <Pencil /> 수정
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm" disabled={remove.isPending}>
                      <Trash2 /> 삭제
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>응원가를 삭제할까요?</AlertDialogTitle>
                      <AlertDialogDescription>
                        {song.playerName} 선수 응원가가 삭제되며 되돌릴 수 없습니다.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>취소</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDelete}>삭제</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>

            <Button asChild className="w-fit bg-[#FF0000] hover:bg-[#d90000]">
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
                <CirclePlay /> 유튜브에서 응원가 듣기
              </a>
            </Button>

            <div className="grid gap-2">
              <h2 className="text-sm font-semibold text-muted-foreground">응원가 가사</h2>
              <p className="rounded-lg bg-muted p-4 leading-relaxed whitespace-pre-line">{song.lyrics}</p>
            </div>

            <p className="text-xs text-muted-foreground">
              등록일 {new Date(song.createdAt).toLocaleString('ko-KR')}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

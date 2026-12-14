import { Music, Plus, Search } from 'lucide-react'
import { Link } from 'react-router'
import { getErrorMessage } from '@/api/axiosInstance'
import { PlayerImage } from '@/components/PlayerImage'
import { RatingStars } from '@/components/RatingStars'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useCheerSongList } from '@/hooks/useCheerSongs'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { cn } from '@/lib/utils'
import { useFilterStore, type PositionFilter } from '@/store/useFilterStore'
import { PLAYER_POSITIONS, type CheerSongResponse } from '@/types/api'

// 포지션 필터 버튼 목록
const FILTERS: PositionFilter[] = ['전체', ...PLAYER_POSITIONS]

/**
 * 응원가 목록 화면 (UC-1 취미 데이터 리스트)
 * - 선수 이름 검색(300ms 디바운스) → 검색 API
 * - 포지션 필터는 받아온 목록을 클라이언트에서 거름
 * - 로딩: 스켈레톤 카드, 오류: 다시 시도, 데이터 없음: 등록 유도
 */
export default function CheerSongListPage() {
  const { position, keyword, setPosition, setKeyword } = useFilterStore()
  const debouncedKeyword = useDebouncedValue(keyword, 300)
  const { data, isPending, isError, error, refetch } = useCheerSongList(debouncedKeyword)

  // 포지션 필터 적용
  const songs = (data ?? []).filter((s) => position === '전체' || s.playerPosition === position)

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">내 응원가</h1>
          <p className="text-sm text-muted-foreground">
            삼성 라이온즈 선수 응원가 {data ? `${songs.length}곡` : ''}
          </p>
        </div>
        <Button asChild>
          <Link to="/cheer-songs/new">
            <Plus /> 새 응원가 등록
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="선수 이름 검색" className="pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setPosition(f)}
              className={cn(
                'rounded-full border px-3 py-1 text-sm transition-colors',
                position === f ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-accent',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {isPending ? (
        <Grid>
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="gap-0 overflow-hidden py-0">
              <Skeleton className="aspect-square rounded-none" />
              <div className="grid gap-2 p-4">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </Card>
          ))}
        </Grid>
      ) : isError ? (
        <div className="grid place-items-center gap-3 rounded-xl border bg-card py-16 text-center">
          <p className="text-destructive">{getErrorMessage(error, '목록을 불러오지 못했습니다.')}</p>
          <Button variant="outline" onClick={() => refetch()}>
            다시 시도
          </Button>
        </div>
      ) : songs.length === 0 ? (
        <div className="grid place-items-center gap-3 rounded-xl border border-dashed bg-card py-16 text-center">
          <Music className="size-10 text-muted-foreground" />
          <p className="text-muted-foreground">
            {debouncedKeyword || position !== '전체' ? '조건에 맞는 응원가가 없습니다.' : '등록된 응원가가 없습니다.'}
          </p>
          {!debouncedKeyword && position === '전체' && (
            <Button asChild>
              <Link to="/cheer-songs/new">
                <Plus /> 첫 응원가 등록하기
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <Grid>
          {songs.map((song) => (
            <CheerSongCard key={song.id} song={song} />
          ))}
        </Grid>
      )}
    </div>
  )
}

// 반응형 카드 그리드 (모바일 2열 → 태블릿 3열 → 데스크톱 4열)
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{children}</div>
}

// 응원가 카드: 선수 이미지, 등번호, 이름, 포지션, 별점, 가사 2줄 미리보기
function CheerSongCard({ song }: { song: CheerSongResponse }) {
  return (
    <Link to={`/cheer-songs/${song.id}`} className="group">
      <Card className="h-full gap-0 overflow-hidden py-0 transition-shadow group-hover:shadow-md">
        <div className="relative">
          <PlayerImage src={song.imageUrl} alt={song.playerName} className="aspect-square w-full transition-transform group-hover:scale-[1.02]" />
          <span className="absolute top-2 left-2 rounded-md bg-primary px-2 py-0.5 text-sm font-bold text-primary-foreground shadow">
            No.{song.backNumber}
          </span>
        </div>
        <div className="grid gap-2 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="truncate font-semibold">{song.playerName}</h2>
            <Badge variant="secondary">{song.playerPosition}</Badge>
          </div>
          <RatingStars value={song.rating} />
          <p className="line-clamp-2 text-sm whitespace-pre-line text-muted-foreground">{song.lyrics}</p>
        </div>
      </Card>
    </Link>
  )
}

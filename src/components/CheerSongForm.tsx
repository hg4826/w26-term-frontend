import { useState, type FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { PlayerImage } from '@/components/PlayerImage'
import { RatingStars } from '@/components/RatingStars'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { PLAYER_POSITIONS, type CreateCheerSongRequest, type PlayerPosition } from '@/types/api'

/**
 * 응원가 등록/수정 공용 폼
 * - initial 값이 있으면 수정 모드로 사용
 * - 제출 전 프론트 검증 → 백엔드 DTO 검증과 같은 규칙(등번호 0~999, 선호도 1~5, URL 형식)
 * - 이미지 URL 을 입력하면 왼쪽에 바로 미리보기
 */
interface CheerSongFormProps {
  initial?: Partial<CreateCheerSongRequest>
  submitLabel: string
  pending?: boolean
  onSubmit: (body: CreateCheerSongRequest) => void
  onCancel?: () => void
}

type Errors = Partial<Record<keyof CreateCheerSongRequest, string>>

export function CheerSongForm({ initial, submitLabel, pending, onSubmit, onCancel }: CheerSongFormProps) {
  const [playerName, setPlayerName] = useState(initial?.playerName ?? '')
  const [team, setTeam] = useState(initial?.team ?? '삼성 라이온즈')
  const [playerPosition, setPlayerPosition] = useState<PlayerPosition>(initial?.playerPosition ?? '내야수')
  const [backNumber, setBackNumber] = useState(initial?.backNumber?.toString() ?? '')
  const [rating, setRating] = useState(initial?.rating ?? 3)
  const [lyrics, setLyrics] = useState(initial?.lyrics ?? '')
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? '')
  const [errors, setErrors] = useState<Errors>({})

  // 필드별 오류 메시지를 만들어 반환 (빈 객체면 통과)
  const validate = (): Errors => {
    const e: Errors = {}
    if (!playerName.trim()) e.playerName = '선수 이름은 필수입니다.'
    if (!team.trim()) e.team = '팀 이름은 필수입니다.'
    const num = Number(backNumber)
    if (backNumber.trim() === '' || !Number.isInteger(num) || num < 0 || num > 999)
      e.backNumber = '등번호는 0~999 사이의 정수여야 합니다.'
    if (rating < 1 || rating > 5) e.rating = '선호도는 1~5 사이여야 합니다.'
    if (!lyrics.trim()) e.lyrics = '가사는 필수입니다.'
    if (imageUrl.trim() && !/^https?:\/\/.+/.test(imageUrl.trim()))
      e.imageUrl = '이미지 URL은 http:// 또는 https://로 시작해야 합니다.'
    return e
  }

  // 검증 통과 시 공백을 제거한 값으로 상위 컴포넌트에 전달
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    onSubmit({
      playerName: playerName.trim(),
      team: team.trim(),
      playerPosition,
      backNumber: Number(backNumber),
      rating,
      lyrics: lyrics.trim(),
      imageUrl: imageUrl.trim() || null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 md:grid-cols-[240px_1fr]" noValidate>
      <div className="flex flex-col items-center gap-3">
        <PlayerImage src={imageUrl.trim() || null} alt="이미지 미리보기" className="aspect-square w-full max-w-60 rounded-xl border" />
        <p className="text-xs text-muted-foreground">이미지 미리보기</p>
      </div>

      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="선수 이름" error={errors.playerName}>
            <Input value={playerName} onChange={(e) => setPlayerName(e.target.value)} placeholder="예) 김영웅" aria-invalid={!!errors.playerName} />
          </Field>
          <Field label="팀" error={errors.team}>
            <Input value={team} onChange={(e) => setTeam(e.target.value)} aria-invalid={!!errors.team} />
          </Field>
        </div>

        <Field label="포지션">
          <div className="flex flex-wrap gap-2">
            {PLAYER_POSITIONS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlayerPosition(p)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm transition-colors',
                  playerPosition === p ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-accent',
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="등번호" error={errors.backNumber}>
            <Input type="number" min={0} max={999} value={backNumber} onChange={(e) => setBackNumber(e.target.value)} placeholder="0 ~ 999" aria-invalid={!!errors.backNumber} />
          </Field>
          <Field label="선호도" error={errors.rating}>
            <RatingStars value={rating} onChange={setRating} size="md" />
          </Field>
        </div>

        <Field label="이미지 URL (선택)" error={errors.imageUrl}>
          <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." aria-invalid={!!errors.imageUrl} />
        </Field>

        <Field label="응원가 가사" error={errors.lyrics}>
          <Textarea value={lyrics} onChange={(e) => setLyrics(e.target.value)} rows={8} placeholder="응원가 가사를 입력하세요" aria-invalid={!!errors.lyrics} />
        </Field>

        <div className="flex justify-end gap-2">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} disabled={pending}>
              취소
            </Button>
          )}
          <Button type="submit" disabled={pending}>
            {pending && <Loader2 className="animate-spin" />}
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  )
}

// 라벨 + 입력 + 오류 메시지를 묶는 작은 레이아웃 컴포넌트
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

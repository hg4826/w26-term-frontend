import { useState } from 'react'
import { cn } from '@/lib/utils'

// 이미지 URL 이 없거나 로드에 실패했을 때 보여줄 기본 이미지 (public 폴더)
const FALLBACK = '/player-placeholder.svg'

interface PlayerImageProps {
  src: string | null | undefined
  alt: string
  className?: string
}

// 선수 프로필 이미지 (URL이 없거나 로드 실패 시 기본 이미지)
// 선수 프로필 이미지 출력 컴포넌트 (DB 의 image_url 사용)
// - referrerPolicy="no-referrer": 외부 사이트 이미지 핫링크 차단 회피
// - onError: 실패한 URL 을 기억해 기본 이미지로 대체
export function PlayerImage({ src, alt, className }: PlayerImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const usable = src && src !== failedSrc ? src : FALLBACK

  return (
    <img
      src={usable}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => src && setFailedSrc(src)}
      className={cn('bg-secondary object-cover object-top', className)}
    />
  )
}

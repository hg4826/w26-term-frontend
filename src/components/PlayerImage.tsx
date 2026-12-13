import { useState } from 'react'
import { cn } from '@/lib/utils'

const FALLBACK = '/player-placeholder.svg'

interface PlayerImageProps {
  src: string | null | undefined
  alt: string
  className?: string
}

// 선수 프로필 이미지 (URL이 없거나 로드 실패 시 기본 이미지)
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

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// 조건부 className 을 합치고(clsx) Tailwind 클래스 충돌을 정리(tailwind-merge)한다.
// 예: cn('px-2', isActive && 'bg-primary', 'px-4') → 'bg-primary px-4'
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

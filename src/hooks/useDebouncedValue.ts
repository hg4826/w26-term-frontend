import { useEffect, useState } from 'react'

// 입력값이 delay(ms) 동안 바뀌지 않을 때만 반영 → 검색어 입력 중 API 호출 폭주 방지
export function useDebouncedValue<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])
  return debounced
}

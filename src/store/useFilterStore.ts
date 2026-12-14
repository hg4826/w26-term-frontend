import { create } from 'zustand'
import type { PlayerPosition } from '@/types/api'

/**
 * 목록 화면 필터 상태 (Zustand)
 * - 상세 화면에 갔다가 돌아와도 포지션 필터와 검색어가 유지된다.
 */
export type PositionFilter = '전체' | PlayerPosition

interface FilterState {
  position: PositionFilter
  keyword: string
  setPosition: (position: PositionFilter) => void
  setKeyword: (keyword: string) => void
  reset: () => void
}

export const useFilterStore = create<FilterState>()((set) => ({
  position: '전체',
  keyword: '',
  setPosition: (position) => set({ position }),
  setKeyword: (keyword) => set({ keyword }),
  reset: () => set({ position: '전체', keyword: '' }),
}))

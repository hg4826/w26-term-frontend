import { create } from 'zustand'
import type { PlayerPosition } from '@/types/api'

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

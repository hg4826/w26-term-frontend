import { create } from 'zustand'

interface ServerStatusState {
  pendingSlow: number
  startSlow: () => void
  endSlow: () => void
}

// 3초 이상 걸리는 요청 수 (Render 무료 플랜 콜드 스타트 안내용)
export const useServerStatusStore = create<ServerStatusState>()((set) => ({
  pendingSlow: 0,
  startSlow: () => set((s) => ({ pendingSlow: s.pendingSlow + 1 })),
  endSlow: () => set((s) => ({ pendingSlow: Math.max(0, s.pendingSlow - 1) })),
}))

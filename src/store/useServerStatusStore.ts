import { create } from 'zustand'

// Render 무료 플랜은 15분간 요청이 없으면 잠들고, 첫 요청에 최대 1분이 걸린다.
// 3초 이상 걸리는 요청 개수를 세어 '서버를 깨우는 중' 배너를 표시한다.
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

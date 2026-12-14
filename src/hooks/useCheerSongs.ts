import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { cheerSongApi } from '@/api/cheerSongApi'
import type { CreateCheerSongRequest, UpdateCheerSongRequest } from '@/types/api'

/**
 * TanStack Query 쿼리 키
 * - ['cheer-songs'] 를 접두어로 통일해 등록/수정/삭제 후 한 번에 무효화한다.
 */
export const cheerSongKeys = {
  all: ['cheer-songs'] as const,
  list: () => [...cheerSongKeys.all, 'list'] as const,
  search: (playerName: string) => [...cheerSongKeys.all, 'search', playerName] as const,
  detail: (id: string) => [...cheerSongKeys.all, 'detail', id] as const,
}

// 목록 조회: 검색어가 있으면 검색 API, 없으면 전체 조회 API
export function useCheerSongList(keyword: string) {
  const trimmed = keyword.trim()
  return useQuery({
    queryKey: trimmed ? cheerSongKeys.search(trimmed) : cheerSongKeys.list(),
    queryFn: () => (trimmed ? cheerSongApi.searchCheerSongs(trimmed) : cheerSongApi.getCheerSongs()),
  })
}

// 상세 조회: id 가 있을 때만 실행, 404 는 재시도하지 않음
export function useCheerSong(id: string) {
  return useQuery({
    queryKey: cheerSongKeys.detail(id),
    queryFn: () => cheerSongApi.getCheerSong(id),
    enabled: Boolean(id),
    retry: false,
  })
}

// 등록: 성공 시 응원가 관련 캐시를 모두 무효화 → 목록 자동 갱신
export function useCreateCheerSong() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: CreateCheerSongRequest) => cheerSongApi.createCheerSong(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: cheerSongKeys.all }),
  })
}

// 수정: 상세 캐시는 응답으로 즉시 교체하고 목록 캐시는 무효화
export function useUpdateCheerSong(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: UpdateCheerSongRequest) => cheerSongApi.updateCheerSong(id, body),
    onSuccess: (data) => {
      queryClient.setQueryData(cheerSongKeys.detail(id), data)
      return queryClient.invalidateQueries({ queryKey: cheerSongKeys.all })
    },
  })
}

// 삭제: 상세 캐시 제거 + 목록 캐시 무효화
export function useDeleteCheerSong() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => cheerSongApi.deleteCheerSong(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: cheerSongKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: cheerSongKeys.all })
    },
  })
}

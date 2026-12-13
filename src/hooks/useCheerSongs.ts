import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { cheerSongApi } from '@/api/cheerSongApi'
import type { CreateCheerSongRequest, UpdateCheerSongRequest } from '@/types/api'

export const cheerSongKeys = {
  all: ['cheer-songs'] as const,
  list: () => [...cheerSongKeys.all, 'list'] as const,
  search: (playerName: string) => [...cheerSongKeys.all, 'search', playerName] as const,
  detail: (id: string) => [...cheerSongKeys.all, 'detail', id] as const,
}

export function useCheerSongList(keyword: string) {
  const trimmed = keyword.trim()
  return useQuery({
    queryKey: trimmed ? cheerSongKeys.search(trimmed) : cheerSongKeys.list(),
    queryFn: () => (trimmed ? cheerSongApi.searchCheerSongs(trimmed) : cheerSongApi.getCheerSongs()),
  })
}

export function useCheerSong(id: string) {
  return useQuery({
    queryKey: cheerSongKeys.detail(id),
    queryFn: () => cheerSongApi.getCheerSong(id),
    enabled: Boolean(id),
    retry: false,
  })
}

export function useCreateCheerSong() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: CreateCheerSongRequest) => cheerSongApi.createCheerSong(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: cheerSongKeys.all }),
  })
}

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

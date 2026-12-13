import { axiosInstance } from './axiosInstance'
import type { CheerSongResponse, CreateCheerSongRequest, UpdateCheerSongRequest } from '@/types/api'

const BASE = '/api/v1/cheer-songs'

export const cheerSongApi = {
  getCheerSongs: async () => (await axiosInstance.get<CheerSongResponse[]>(BASE)).data,

  searchCheerSongs: async (playerName: string) =>
    (await axiosInstance.get<CheerSongResponse[]>(`${BASE}/search`, { params: { playerName } })).data,

  getCheerSong: async (id: string) => (await axiosInstance.get<CheerSongResponse>(`${BASE}/${id}`)).data,

  createCheerSong: async (body: CreateCheerSongRequest) =>
    (await axiosInstance.post<CheerSongResponse>(BASE, body)).data,

  updateCheerSong: async (id: string, body: UpdateCheerSongRequest) =>
    (await axiosInstance.put<CheerSongResponse>(`${BASE}/${id}`, body)).data,

  deleteCheerSong: async (id: string) => {
    await axiosInstance.delete(`${BASE}/${id}`)
  },
}

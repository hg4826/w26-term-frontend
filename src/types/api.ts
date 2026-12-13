export interface AuthRequest {
  email: string
  password: string // 최소 6자 이상
}

export interface SupabaseTokenResponse {
  access_token: string
  refresh_token: string
  expires_in: number
  token_type: string
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export const PLAYER_POSITIONS = ['투수', '포수', '내야수', '외야수'] as const
export type PlayerPosition = (typeof PLAYER_POSITIONS)[number]

export interface CheerSongResponse {
  id: string
  createdAt: string
  userId: string
  playerName: string
  team: string
  playerPosition: PlayerPosition
  backNumber: number
  rating: number
  lyrics: string
  imageUrl: string | null
}

export interface CreateCheerSongRequest {
  playerName: string
  team: string
  playerPosition: PlayerPosition
  backNumber: number
  rating: number
  lyrics: string
  imageUrl?: string | null
}

export type UpdateCheerSongRequest = CreateCheerSongRequest

export interface ErrorResponse {
  timestamp: string
  status: number
  error: string
  message: string
}

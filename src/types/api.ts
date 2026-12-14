/**
 * 백엔드 API 요청/응답 타입 정의
 * - Kotlin DTO(AuthDto.kt, CheerSongDto.kt)와 필드명을 일치시킨다.
 */

// 로그인·회원가입 요청
export interface AuthRequest {
  email: string
  password: string // 최소 6자 이상
}

// 로그인/재발급 응답 (Supabase 형식 그대로 snake_case)
export interface SupabaseTokenResponse {
  access_token: string
  refresh_token: string
  expires_in: number
  token_type: string
}

export interface RefreshTokenRequest {
  refreshToken: string
}

// 포지션 목록 (백엔드 @Pattern 검증, DB CHECK 제약과 동일)
export const PLAYER_POSITIONS = ['투수', '포수', '내야수', '외야수'] as const
export type PlayerPosition = (typeof PLAYER_POSITIONS)[number]

// 응원가 응답: imageUrl 이 null 이면 기본 이미지를 표시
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

// 응원가 등록 요청 (userId 는 백엔드가 JWT 에서 꺼내므로 보내지 않음)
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

// 백엔드 GlobalExceptionHandler 의 공통 오류 응답
export interface ErrorResponse {
  timestamp: string
  status: number
  error: string
  message: string
}

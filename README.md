# w26-term-frontend — Lions Cheer Song

삼성 라이온즈 선수 응원가 관리 웹 앱 (웹서버프로그래밍 텀 프로젝트 프론트엔드)

- 백엔드: [hg4826/w26-term-backend](https://github.com/hg4826/w26-term-backend) (Kotlin Spring Boot + JPA + Supabase)
- 기술 스택: Vite + React + TypeScript, React Router, Zustand, TanStack Query, Axios, Tailwind CSS (shadcn/ui 스타일)
- 요구사항 문서: [w26-term-frontend-prd.md](./w26-term-frontend-prd.md)

## 실행

```bash
pnpm install
cp .env.example .env.local   # VITE_API_BASE_URL 설정
pnpm dev
```

## 배포

- Vercel: 환경 변수 `VITE_API_BASE_URL` = Render 백엔드 URL (끝에 `/` 없이)
- `vercel.json` SPA 리라이트 적용

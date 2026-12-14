/**
 * 앱 진입점: index.html 의 #root 에 React 앱을 렌더링한다.
 * StrictMode 는 개발 중 잠재적 문제(부수 효과 중복 등)를 경고한다.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

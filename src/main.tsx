import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// 注意：移除了 StrictMode 以避免开发环境的重复请求
// StrictMode 会在开发模式下故意执行两次 useEffect，导致 API 请求重复
// 如果需要 StrictMode 的检查功能，请参考 DUPLICATE_REQUEST_SOLUTION.md 中的其他解决方案
createRoot(document.getElementById('root')!).render(
  <App />
)

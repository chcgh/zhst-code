import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { Toaster } from 'sonner'
import App from './App.tsx'
import './index.css'

// Ant Design 全局配置
const antdConfig = {
  locale: zhCN,
  theme: {
    token: {
      colorPrimary: '#1890ff',
      borderRadius: 6,
    },
  },
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider {...antdConfig}>
        <App />
        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={3000}
        />
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
)
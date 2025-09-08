import { useState, useEffect } from 'react'

type Theme = 'light' | 'dark'

/**
 * 主题管理Hook
 * @returns 主题相关的状态和方法
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    // 从localStorage获取保存的主题，默认为light
    const savedTheme = localStorage.getItem('theme') as Theme
    return savedTheme || 'light'
  })

  // 切换主题
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  // 设置指定主题
  const setThemeMode = (mode: Theme) => {
    setTheme(mode)
  }

  // 监听主题变化，更新DOM和localStorage
  useEffect(() => {
    const root = document.documentElement
    
    // 移除之前的主题类
    root.classList.remove('light', 'dark')
    
    // 添加新的主题类
    root.classList.add(theme)
    
    // 保存到localStorage
    localStorage.setItem('theme', theme)
  }, [theme])

  // 监听系统主题变化
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleChange = (e: MediaQueryListEvent) => {
      // 只有在没有手动设置主题时才跟随系统
      const savedTheme = localStorage.getItem('theme')
      if (!savedTheme) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return {
    theme,
    toggleTheme,
    setThemeMode,
    isDark: theme === 'dark',
    isLight: theme === 'light'
  }
}
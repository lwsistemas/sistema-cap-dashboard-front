import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'dark', // 'dark' | 'light'

      setTheme: (theme) => {
        set({ theme })
        document.documentElement.classList.toggle('dark', theme === 'dark')
      },

      toggleTheme: () => {
        const newTheme = get().theme === 'dark' ? 'light' : 'dark'
        get().setTheme(newTheme)
      },

      isDark: () => get().theme === 'dark'
    }),
    {
      name: 'theme-storage'
    }
  )
)

// Initialize theme on load
if (typeof window !== 'undefined') {
  const theme = useThemeStore.getState().theme
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

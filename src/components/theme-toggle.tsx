'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { THEME_COLOR_DARK, THEME_COLOR_LIGHT, THEME_STORAGE_KEY } from '@/lib/theme-script'

const ICON_TRANSITION =
  'transition-[opacity,scale,rotate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none'

export function ThemeToggle() {
  function toggleTheme() {
    const isDark = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = isDark ? THEME_COLOR_DARK : THEME_COLOR_LIGHT
    })
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative grid size-8 place-items-center rounded-xl [corner-shape:squircle] text-muted transition-colors duration-150 after:absolute after:-inset-1.5 after:content-[''] hover:bg-zinc-100 hover:text-fg dark:hover:bg-zinc-800"
    >
      <HugeiconsIcon
        icon={Moon02Icon}
        size={16}
        aria-hidden
        className={`[grid-area:1/1] ${ICON_TRANSITION} dark:scale-50 dark:rotate-45 dark:opacity-0`}
      />
      <HugeiconsIcon
        icon={Sun03Icon}
        size={16}
        aria-hidden
        className={`[grid-area:1/1] ${ICON_TRANSITION} -rotate-45 scale-50 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`}
      />
    </button>
  )
}

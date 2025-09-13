import { createI18n } from 'vue-i18n'
import { messages } from './messages'

type Locale = keyof typeof messages

function getInitialLocale(): Locale {
  const saved = localStorage.getItem('locale') as Locale | null
  if (saved && messages[saved]) return saved
  const nav = navigator.language?.toLowerCase() || 'en'
  return nav.startsWith('et') ? 'et' : 'en'
}

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'en',
  messages,
})

export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale
  localStorage.setItem('locale', locale)
}

export type { Locale }


// Константы приложения

export const APP_CONFIG = {
  NAME: 'Финансовый трекер',
  VERSION: '1.0.0',
  DESCRIPTION: 'Telegram Mini App для отслеживания доходов и расходов',
} as const;

export const THEME_CONFIG = {
  LIGHT: 'light',
  DARK: 'dark',
  STORAGE_KEY: 'theme',
} as const;

export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
  },
  DELAY: {
    STAGGER: 100,
  },
} as const;

export const PERFORMANCE_CONFIG = {
  DEBOUNCE_DELAY: 300,
  THROTTLE_DELAY: 100,
  VIRTUALIZATION_THRESHOLD: 100,
} as const;

export const TELEGRAM_CONFIG = {
  WEB_APP_SCRIPT: 'https://telegram.org/js/telegram-web-app.js',
  MAIN_BUTTON_TIMEOUT: 2000,
} as const;

export const CURRENCY_CONFIG = {
  SYMBOL: '₽',
  LOCALE: 'ru-RU',
  DECIMAL_PLACES: 2,
} as const;

export const DATE_CONFIG = {
  LOCALE: 'ru-RU',
  FORMATS: {
    SHORT: { month: 'short', day: 'numeric' },
    TIME: { hour: '2-digit', minute: '2-digit' },
  },
} as const;


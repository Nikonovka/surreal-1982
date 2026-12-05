import { TELEGRAM_USERNAME } from '../config/contacts'

export function generateTelegramUrl(collageTitle: string): string {
  const message = `Доброго дня! Мене цікавить колаж «${collageTitle}». Підкажіть, будь ласка, щодо придбання.`

  return `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(message)}`
}
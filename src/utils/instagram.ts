import { INSTAGRAM_USERNAME } from '../config/contacts'

export function generateInstagramUrl(): string {
  return `https://ig.me/m/${INSTAGRAM_USERNAME}`
}

export function generateInstagramMessage(collageTitle: string): string {
  return `Доброго дня! Мене цікавить колаж «${collageTitle}». Підкажіть, будь ласка, щодо придбання.`
}
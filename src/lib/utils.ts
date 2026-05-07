import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date, format?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("pt-BR", format).format(date)
}

export const BASE_PATH = process.env.NODE_ENV === 'production' ? '/cameopub' : ''

export function asset(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${BASE_PATH}${normalized}`
}

import jwt from 'jsonwebtoken'
import { getCookie } from 'h3'

export function verifyAuth(event: any) {
  const token = getCookie(event, 'auth_token')
  if (!token) return null

  try {
    const config = useRuntimeConfig()
    return jwt.verify(token, config.jwtSecret)
  } catch {
    return null
  }
}

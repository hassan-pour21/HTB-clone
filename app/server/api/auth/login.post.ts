import jwt from 'jsonwebtoken'
import { setCookie } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  // 🔴 Replace with real DB lookup later
  if (email !== 'admin@demo.com' || password !== 'password') {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid credentials',
    })
  }

  const config = useRuntimeConfig()

  const token = jwt.sign(
    { id: '1', email },
    config.jwtSecret,
    { expiresIn: '1h' }
  )

  setCookie(event, 'auth_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  })

  return { success: true }
})

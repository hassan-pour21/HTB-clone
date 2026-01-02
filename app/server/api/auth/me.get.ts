import { verifyAuth } from '~/server/utils/auth'

export default defineEventHandler((event) => {
  const user = verifyAuth(event)
  if (!user) {
    throw createError({ statusCode: 401 })
  }
  return user
})

import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

const COOKIE = 'galvia_admin'
function signature() {
  const secret = process.env.ADMIN_PASSWORD
  return secret ? createHmac('sha256', secret).update('galvia-admin-session-v1').digest('hex') : null
}
export async function isAdmin() {
  const expected = signature()
  if (!expected) return false
  const jar = await cookies()
  const value = jar.get(COOKIE)?.value || ''
  const a = Buffer.from(value)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}
export function adminCookie() {
  const value = signature()
  if (!value) throw new Error('Set ADMIN_PASSWORD to enable admin sign-in.')
  return { name: COOKIE, value, httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const, path: '/', maxAge: 60 * 60 * 12 }
}

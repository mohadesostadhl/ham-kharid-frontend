import { useState } from '#imports'
import { $fetch } from 'ofetch'
import type { AuthState, User } from '~/types'

let sessionRequest: Promise<void> | null = null

function message(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(message).join(' ')
  if (value && typeof value === 'object') return Object.values(value).map(message).join(' ')
  return 'ارتباط برقرار نشد. دوباره تلاش کنید.'
}
export function useApi() {
  const config = useRuntimeConfig()
  const apiBase = String(config.public.apiBase).replace(/\/$/, '')
  const user = useState<User | null>('user', () => null)
  const csrf = useState('csrf', () => '')
  const ready = useState('session-ready', () => false)
  async function session() {
    if (sessionRequest) return sessionRequest
    sessionRequest = loadSession().finally(() => {
      sessionRequest = null
    })
    return sessionRequest
  }
  async function loadSession() {
    const data = await $fetch<AuthState>(`${apiBase}/auth/session/`, {
      credentials: 'include',
    })
    user.value = data.user
    csrf.value = data.csrf_token
    ready.value = true
  }
  async function request<T>(
    path: string,
    method: 'GET' | 'POST' = 'GET',
    body?: object,
  ): Promise<T> {
    try {
      if (method !== 'GET' && !csrf.value) await session()
      return await $fetch<T>(`${apiBase}${path}`, {
        method,
        body,
        credentials: 'include',
        headers: method === 'POST' ? { 'X-CSRFToken': csrf.value } : {},
      })
    } catch (error: unknown) {
      const data = (error as { data?: { errors?: unknown; detail?: unknown } }).data
      throw new Error(message(data?.errors || data?.detail))
    }
  }
  async function authenticate(path: 'login' | 'signup', body: object) {
    if (sessionRequest) await sessionRequest
    const result = await request<AuthState>(`/auth/${path}/`, 'POST', body)
    csrf.value = result.csrf_token
    await session()
    if (!user.value || user.value.id !== result.user?.id) {
      throw new Error('نشست ورود حفظ نشد. کوکی‌های سایت را فعال کنید و دوباره وارد شوید.')
    }
  }
  async function logout() {
    const result = await request<AuthState>('/auth/logout/', 'POST')
    user.value = null
    csrf.value = result.csrf_token
    ready.value = true
  }
  return { user, ready, session, request, authenticate, logout }
}

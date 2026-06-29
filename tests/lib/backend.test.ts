import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

// Set env vars before importing module
beforeEach(() => {
  process.env.CLAIMS_API_URL = 'https://claims.example.com'
  process.env.TASK_API_URL = 'https://tasks.example.com'
  vi.resetModules()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('fetchWithTimeout', () => {
  it('resolves when fetch resolves in time', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })))
    const { fetchWithTimeout } = await import('@/lib/backend')
    const res = await fetchWithTimeout('https://example.com')
    expect(res.status).toBe(200)
  })

  it('aborts and throws when fetch stalls beyond timeout', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(
        (_url: string, init?: RequestInit) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () =>
              reject(new DOMException('aborted', 'AbortError'))
            )
          })
      )
    )
    const { fetchWithTimeout } = await import('@/lib/backend')
    await expect(fetchWithTimeout('https://example.com', {}, 50)).rejects.toThrow('aborted')
  })
})

describe('fetchUpstream — header filtering', () => {
  it('forwards x-api-key and content-type but strips cookie', async () => {
    const captured: HeadersInit[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation((_url: string, init: RequestInit) => {
        captured.push(init.headers as HeadersInit)
        return Promise.resolve(new Response('{}', { status: 200 }))
      })
    )
    const { fetchUpstream } = await import('@/lib/backend')
    const { NextRequest } = await import('next/server')
    const req = new NextRequest('https://gateway.example.com/api/claims/123', {
      headers: {
        'x-api-key': 'secret',
        'content-type': 'application/json',
        cookie: 'session=abc',
      },
    })
    await fetchUpstream('claims', req, ['123'])
    const sent = new Headers(captured[0] as HeadersInit)
    expect(sent.get('x-api-key')).toBe('secret')
    expect(sent.get('content-type')).toBe('application/json')
    expect(sent.get('cookie')).toBeNull()
  })
})

describe('module-level env guard', () => {
  beforeEach(() => {
    vi.resetModules()
    delete process.env.CLAIMS_API_URL
  })

  afterEach(() => {
    process.env.CLAIMS_API_URL = 'https://claims.example.com'
  })

  it('throws when CLAIMS_API_URL is not set', async () => {
    await expect(import('@/lib/backend')).rejects.toThrow('CLAIMS_API_URL env var is not set')
  })
})

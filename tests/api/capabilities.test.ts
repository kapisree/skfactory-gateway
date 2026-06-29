import { describe, it, expect, beforeAll } from 'vitest'

describe('capabilities route', () => {
  beforeAll(() => {
    process.env.CLAIMS_API_URL = 'https://claims.example.com'
    process.env.TASK_API_URL = 'https://tasks.example.com'
  })

  it('GET / returns capabilities JSON', async () => {
    const { GET } = await import('@/app/api/route')
    const res = await GET()
    const body = await res.json()
    expect(res.status).toBe(200)
    expect(body.version).toBe('0.1.0')
    expect(body.routes).toHaveLength(2)
    expect(body.routes[0].path).toBe('/api/claims/[...path]')
    expect(body.routes[1].path).toBe('/api/tasks/[...path]')
  })
})

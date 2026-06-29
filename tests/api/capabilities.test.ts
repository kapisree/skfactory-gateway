import { describe, it, expect } from 'vitest'
import { GET } from '@/app/api/capabilities/route'

describe('capabilities route', () => {
  it('returns capabilities JSON', async () => {
    const res = await GET()
    const body = await res.json()
    expect(res.status).toBe(200)
    expect(body.gateway).toBe('SKFactory API Gateway')
    expect(body.version).toBe('1.0.0')
    expect(Object.keys(body.routes)).toHaveLength(2)
  })
})

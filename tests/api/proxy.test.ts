import { describe, it, expect, vi, beforeAll } from 'vitest'
import { NextRequest } from 'next/server'

// Env vars must be set before any module that reads them at load time
beforeAll(() => {
  process.env.CLAIMS_API_URL = 'https://claims.example.com'
  process.env.TASK_API_URL = 'https://tasks.example.com'
})

// Mock fetchUpstream so route handlers don't make real network calls
vi.mock('@/lib/backend', () => ({
  fetchUpstream: vi.fn(),
}))

import { fetchUpstream } from '@/lib/backend'

describe('claims proxy route', () => {
  it('GET delegates to fetchUpstream with service=claims', async () => {
    const { GET } = await import('@/app/api/claims/[...path]/route')
    const req = new NextRequest('http://localhost/api/claims/123')
    await GET(req, { params: { path: ['123'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('claims', req, ['123'])
  })

  it('POST delegates to fetchUpstream with service=claims', async () => {
    const { POST } = await import('@/app/api/claims/[...path]/route')
    const req = new NextRequest('http://localhost/api/claims/submit', { method: 'POST' })
    await POST(req, { params: { path: ['submit'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('claims', req, ['submit'])
  })

  it('PUT delegates to fetchUpstream with service=claims', async () => {
    const { PUT } = await import('@/app/api/claims/[...path]/route')
    const req = new NextRequest('http://localhost/api/claims/123', { method: 'PUT' })
    await PUT(req, { params: { path: ['123'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('claims', req, ['123'])
  })

  it('PATCH delegates to fetchUpstream with service=claims', async () => {
    const { PATCH } = await import('@/app/api/claims/[...path]/route')
    const req = new NextRequest('http://localhost/api/claims/123/status', { method: 'PATCH' })
    await PATCH(req, { params: { path: ['123', 'status'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('claims', req, ['123', 'status'])
  })

  it('DELETE delegates to fetchUpstream with service=claims', async () => {
    const { DELETE } = await import('@/app/api/claims/[...path]/route')
    const req = new NextRequest('http://localhost/api/claims/123', { method: 'DELETE' })
    await DELETE(req, { params: { path: ['123'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('claims', req, ['123'])
  })
})

describe('tasks proxy route', () => {
  it('GET delegates to fetchUpstream with service=tasks', async () => {
    const { GET } = await import('@/app/api/tasks/[...path]/route')
    const req = new NextRequest('http://localhost/api/tasks/456')
    await GET(req, { params: { path: ['456'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('tasks', req, ['456'])
  })

  it('POST delegates to fetchUpstream with service=tasks', async () => {
    const { POST } = await import('@/app/api/tasks/[...path]/route')
    const req = new NextRequest('http://localhost/api/tasks/create', { method: 'POST' })
    await POST(req, { params: { path: ['create'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('tasks', req, ['create'])
  })

  it('PUT delegates to fetchUpstream with service=tasks', async () => {
    const { PUT } = await import('@/app/api/tasks/[...path]/route')
    const req = new NextRequest('http://localhost/api/tasks/456', { method: 'PUT' })
    await PUT(req, { params: { path: ['456'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('tasks', req, ['456'])
  })

  it('PATCH delegates to fetchUpstream with service=tasks', async () => {
    const { PATCH } = await import('@/app/api/tasks/[...path]/route')
    const req = new NextRequest('http://localhost/api/tasks/456/complete', { method: 'PATCH' })
    await PATCH(req, { params: { path: ['456', 'complete'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('tasks', req, ['456', 'complete'])
  })

  it('DELETE delegates to fetchUpstream with service=tasks', async () => {
    const { DELETE } = await import('@/app/api/tasks/[...path]/route')
    const req = new NextRequest('http://localhost/api/tasks/456', { method: 'DELETE' })
    await DELETE(req, { params: { path: ['456'] } })
    expect(fetchUpstream).toHaveBeenCalledWith('tasks', req, ['456'])
  })
})

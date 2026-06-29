import { NextRequest, NextResponse } from 'next/server'

const CLAIMS_API_URL = process.env.CLAIMS_API_URL
const TASK_API_URL = process.env.TASK_API_URL

if (!CLAIMS_API_URL) throw new Error('CLAIMS_API_URL env var is not set')
if (!TASK_API_URL) throw new Error('TASK_API_URL env var is not set')

export const BACKEND_URLS = {
  claims: CLAIMS_API_URL,
  tasks: TASK_API_URL,
} as const

const FORWARDED_HEADERS = ['authorization', 'x-api-key', 'content-type']
export const TIMEOUT_MS = 10_000

export async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } finally {
    clearTimeout(id)
  }
}

export async function fetchUpstream(
  service: keyof typeof BACKEND_URLS,
  req: NextRequest,
  pathSegments: string[]
): Promise<NextResponse> {
  const base = BACKEND_URLS[service]
  const path = pathSegments.join('/')
  const url = `${base}/${path}${req.nextUrl.search}`

  const headers = new Headers()
  for (const key of FORWARDED_HEADERS) {
    const val = req.headers.get(key)
    if (val) headers.set(key, val)
  }

  let response: Response
  try {
    response = await fetchWithTimeout(url, {
      method: req.method,
      headers,
      body: req.method !== 'GET' && req.method !== 'HEAD' ? req.body : undefined,
      // @ts-expect-error — Node 18+ fetch needs duplex for streaming body
      duplex: 'half',
    })
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return NextResponse.json({ error: 'upstream timeout' }, { status: 504 })
    }
    return NextResponse.json({ error: 'bad gateway' }, { status: 502 })
  }

  const body = await response.arrayBuffer()
  return new NextResponse(body, {
    status: response.status,
    headers: {
      'content-type': response.headers.get('content-type') ?? 'application/json',
    },
  })
}

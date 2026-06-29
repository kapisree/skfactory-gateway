import { NextResponse } from 'next/server'
import { getHealthResponse } from '@/lib/health'

export async function GET() {
  try {
    const data = await getHealthResponse()
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 's-maxage=10, stale-while-revalidate=20' },
    })
  } catch {
    return NextResponse.json({ error: 'internal server error' }, { status: 500 })
  }
}

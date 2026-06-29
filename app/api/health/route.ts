import { NextResponse } from 'next/server'
import { getHealthResponse } from '@/lib/health'

export async function GET() {
  const data = await getHealthResponse()
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 's-maxage=10, stale-while-revalidate=20' },
  })
}

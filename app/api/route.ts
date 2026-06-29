import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({
    gateway: 'SKFactory API Gateway',
    version: '1.0.0',
    routes: {
      '/api/claims/*': 'ClaimsApi — include X-Api-Key header',
      '/api/tasks/*':  'TaskApi — no auth required',
    },
  })
}

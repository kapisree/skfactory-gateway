import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({
    version: '0.1.0',
    routes: [
      { path: '/api/claims/[...path]', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] },
      { path: '/api/tasks/[...path]', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] },
    ],
  })
}

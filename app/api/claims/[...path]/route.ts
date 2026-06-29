import { NextRequest } from 'next/server'
import { fetchUpstream } from '@/lib/backend'

type Params = { params: { path: string[] } }

export const GET    = (req: NextRequest, { params }: Params) => fetchUpstream('claims', req, params.path)
export const POST   = (req: NextRequest, { params }: Params) => fetchUpstream('claims', req, params.path)
export const PUT    = (req: NextRequest, { params }: Params) => fetchUpstream('claims', req, params.path)
export const PATCH  = (req: NextRequest, { params }: Params) => fetchUpstream('claims', req, params.path)
export const DELETE = (req: NextRequest, { params }: Params) => fetchUpstream('claims', req, params.path)

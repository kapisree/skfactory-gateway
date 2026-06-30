import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ClaimCard } from '@/components/ClaimCard'
import type { Claim } from '@/lib/types'

const claim: Claim = {
  claimId: 'CLM-001',
  status: 'Approved',
  lastUpdated: '2026-01-15',
}

describe('ClaimCard', () => {
  it('renders claimId', () => {
    render(<ClaimCard claim={claim} />)
    expect(screen.getByText('CLM-001')).toBeInTheDocument()
  })

  it('renders status', () => {
    render(<ClaimCard claim={claim} />)
    expect(screen.getByText('Approved')).toBeInTheDocument()
  })
})

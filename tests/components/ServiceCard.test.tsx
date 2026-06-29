import { render, screen } from '@testing-library/react'
import { ServiceCard } from '@/components/ServiceCard'

describe('ServiceCard', () => {
  it('renders service name and latency', () => {
    render(
      <ServiceCard
        name="ClaimsApi"
        health={{ status: 'up', latencyMs: 42, totalClaims: 7, recentClaims: [] }}
      />
    )
    expect(screen.getByText('ClaimsApi')).toBeInTheDocument()
    expect(screen.getByText(/42 ms/)).toBeInTheDocument()
    expect(screen.getByText(/7 claims/)).toBeInTheDocument()
  })

  it('shows stale label when stale=true', () => {
    render(
      <ServiceCard
        name="ClaimsApi"
        health={{ status: 'up', latencyMs: 42, totalClaims: 7, recentClaims: [], stale: true }}
      />
    )
    expect(screen.getByText('stale')).toBeInTheDocument()
  })

  it('applies red colour class when status is down', () => {
    const { container } = render(
      <ServiceCard
        name="TaskApi"
        health={{ status: 'down', latencyMs: 0, totalTasks: 0, recentTasks: [] }}
      />
    )
    expect(container.querySelector('.bg-red-500')).toBeInTheDocument()
  })
})

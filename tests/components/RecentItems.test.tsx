import { render, screen } from '@testing-library/react'
import { RecentItems } from '@/components/RecentItems'
import type { Claim, Task } from '@/lib/types'

const claims: Claim[] = [
  { claimId: 'aaaa-1111', status: 'Approved', lastUpdated: '' },
]
const tasks: Task[] = [
  { id: 'bbbb-2222', title: 'Buy milk', description: null, isComplete: true, createdAt: '' },
]

describe('RecentItems', () => {
  it('renders claim id prefix and status', () => {
    render(<RecentItems label="claims" items={claims} />)
    expect(screen.getByText(/aaaa-111/)).toBeInTheDocument()
    expect(screen.getByText(/Approved/)).toBeInTheDocument()
  })

  it('renders task title and complete marker', () => {
    render(<RecentItems label="tasks" items={tasks} />)
    expect(screen.getByText(/Buy milk/)).toBeInTheDocument()
    expect(screen.getByText(/✓/)).toBeInTheDocument()
  })

  it('shows empty message when list is empty', () => {
    render(<RecentItems label="tasks" items={[]} />)
    expect(screen.getByText(/none/)).toBeInTheDocument()
  })
})

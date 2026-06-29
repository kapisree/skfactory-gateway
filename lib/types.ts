export interface ServiceHealth {
  status: 'up' | 'degraded' | 'down'
  latencyMs: number
  stale?: boolean
}

export interface Claim {
  claimId: string
  status: 'Submitted' | 'UnderReview' | 'Approved' | 'Denied' | 'Paid'
  lastUpdated: string
}

export interface Task {
  id: string
  title: string
  description: string | null
  isComplete: boolean
  createdAt: string
}

export interface ClaimsHealth extends ServiceHealth {
  totalClaims: number
  recentClaims: Claim[]
}

export interface TasksHealth extends ServiceHealth {
  totalTasks: number
  recentTasks: Task[]
}

export interface HealthResponse {
  services: {
    claims: ClaimsHealth
    tasks: TasksHealth
  }
  generatedAt: string
}

/**
 * packages/lib/src/api-client.ts
 *
 * Shared API client used by ALL LMS frontend pages.
 * - Automatically attaches JWT from localStorage
 * - Consistent error handling
 * - TypeScript typed responses
 */

const BASE = process.env.NEXT_PUBLIC_LMS_URL ?? ''

export interface ApiResponse<T> {
  data:  T | null
  error: string | null
  meta?: { total: number; page: number; limit: number; pages: number }
}

function getToken(): string {
  if (typeof window === 'undefined') return ''
  return localStorage.getItem('cn_token') ?? ''
}

async function request<T>(
  path:    string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const token = getToken()

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers ?? {}),
  }

  try {
    const res  = await fetch(`${BASE}${path}`, { ...options, headers })
    const json = await res.json() as ApiResponse<T>
    return json
  } catch (e: any) {
    return { data: null, error: e.message ?? 'Network error' }
  }
}

// ─── Auth ────────────────────────────────────────────
export const authApi = {
  login(email: string, password: string) {
    return request<{ token: string; user: User }>('/api/auth/login', {
      method: 'POST',
      body:   JSON.stringify({ email, password }),
    })
  },
  register(name: string, email: string, password: string, phone?: string) {
    return request<{ token: string; user: User }>('/api/auth/register', {
      method: 'POST',
      body:   JSON.stringify({ name, email, password, phone }),
    })
  },
  me() {
    return request<User>('/api/auth/me')
  },
}

// ─── Programs ────────────────────────────────────────
export const programsApi = {
  list(params?: { type?: string; category?: string; q?: string; page?: number }) {
    const qs = new URLSearchParams(params as any).toString()
    return request<Program[]>(`/api/programs${qs ? `?${qs}` : ''}`)
  },
  get(slug: string) {
    return request<Program>(`/api/programs/${slug}`)
  },
}

// ─── Applications ─────────────────────────────────────
export const applicationsApi = {
  submit(data: {
    programId:  string
    motivation: string
    experience?: string
    linkedin?:   string
    portfolio?:  string
    resumeUrl?:  string
  }) {
    return request<Application>('/api/apply', { method: 'POST', body: JSON.stringify(data) })
  },
  myApplications() {
    return request<Application[]>('/api/dashboard')
  },
}

// ─── Dashboard ────────────────────────────────────────
export const dashboardApi = {
  get() {
    return request<DashboardData>('/api/dashboard')
  },
}

// ─── Payments ─────────────────────────────────────────
export const paymentsApi = {
  initialize(programId: string) {
    return request<{ authorizationUrl: string; reference: string; accessCode: string }>(
      '/api/payments/initialize',
      { method: 'POST', body: JSON.stringify({ programId }) },
    )
  },
  verify(reference: string) {
    return request<{ payment: Payment; alreadyProcessed: boolean }>(
      `/api/payments/verify?reference=${reference}`,
    )
  },
}

// ─── Partnerships ─────────────────────────────────────
export const partnershipsApi = {
  submit(data: {
    orgName:      string
    contactName:  string
    contactEmail: string
    contactPhone?: string
    budget?:       string
    goals:         string
    audienceSize?: number
    message?:      string
  }) {
    return request<Partnership>('/api/partnerships', { method: 'POST', body: JSON.stringify(data) })
  },
}

// ─── Admin ────────────────────────────────────────────
export const adminApi = {
  getApplications(params?: { page?: number; status?: string }) {
    const qs = new URLSearchParams(params as any).toString()
    return request<Application[]>(`/api/admin/applications${qs ? `?${qs}` : ''}`)
  },
  reviewApplication(id: string, status: 'APPROVED' | 'REJECTED', reviewNote?: string) {
    return request<Application>(`/api/admin/applications/${id}/review`, {
      method: 'PATCH',
      body:   JSON.stringify({ status, reviewNote }),
    })
  },
  getPrograms() {
    return request<Program[]>('/api/admin/programs')
  },
  createProgram(data: Partial<Program>) {
    return request<Program>('/api/admin/programs', { method: 'POST', body: JSON.stringify(data) })
  },
  getPayments(params?: { page?: number; status?: string }) {
    const qs = new URLSearchParams(params as any).toString()
    return request<Payment[]>(`/api/admin/payments${qs ? `?${qs}` : ''}`)
  },
  createSponsorship(data: {
    programId:      string
    organizationId: string
    seatsTotal:     number
    amountPaid?:    number
    paymentMethod?: string
    paymentRef?:    string
    notes?:         string
  }) {
    return request<SponsorshipAllocation>('/api/admin/sponsorships', {
      method: 'POST',
      body:   JSON.stringify(data),
    })
  },
  getSponsorships() {
    return request<SponsorshipAllocation[]>('/api/admin/sponsorships')
  },
  getDashboardStats() {
    return request<AdminStats>('/api/admin/stats')
  },
}

// ─── Types ────────────────────────────────────────────
export interface User {
  id:            string
  name:          string
  email:         string
  role:          'ADMIN' | 'STUDENT' | 'ORGANIZATION'
  avatarUrl?:    string
  phone?:        string
  emailVerified: boolean
  createdAt:     string
}

export interface Program {
  id:              string
  title:           string
  slug:            string
  description:     string
  type:            'SPONSORED' | 'PAID' | 'CORPORATE'
  status:          'DRAFT' | 'OPEN' | 'CLOSED' | 'ARCHIVED'
  price?:          number | null
  currency:        string
  durationWeeks?:  number | null
  instructor?:     string | null
  coverImageUrl?:  string | null
  maxEnrollment?:  number | null
  startDate?:      string | null
  scholarshipSeats?: number | null
  category?:       { id: string; name: string; slug: string } | null
  organization?:   { name: string; logoUrl?: string | null } | null
  _count?:         { enrollments: number; applications: number }
  sponsorshipAllocations?: SponsorshipAllocation[]
}

export interface Application {
  id:          string
  userId:      string
  programId:   string
  status:      'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'WITHDRAWN'
  motivation:  string
  experience?: string | null
  linkedin?:   string | null
  portfolio?:  string | null
  resumeUrl?:  string | null
  reviewNote?: string | null
  createdAt:   string
  program?:    Pick<Program, 'title' | 'slug' | 'type'>
}

export interface Enrollment {
  id:          string
  userId:      string
  programId:   string
  status:      'ACTIVE' | 'COMPLETED' | 'DROPPED'
  progress:    number
  enrolledAt:  string
  completedAt?: string | null
  program?:    Pick<Program, 'title' | 'slug' | 'type' | 'coverImageUrl'>
}

export interface Payment {
  id:        string
  userId:    string
  programId: string
  amount:    number
  currency:  string
  reference: string
  status:    'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED'
  paidAt?:   string | null
  createdAt: string
  program?:  Pick<Program, 'title'>
  user?:     Pick<User, 'name' | 'email'>
}

export interface DashboardData {
  enrollments:  Enrollment[]
  applications: Application[]
  payments:     Payment[]
}

export interface Partnership {
  id:            string
  orgName:       string
  contactName:   string
  contactEmail:  string
  status:        string
  createdAt:     string
}

export interface SponsorshipAllocation {
  id:             string
  programId:      string
  organizationId: string
  seatsTotal:     number
  seatsUsed:      number
  amountPaid?:    number | null
  paymentMethod?: string | null
  paymentRef?:    string | null
  confirmedAt?:   string | null
  organization?:  { name: string }
  program?:       { title: string; type: string }
}

export interface AdminStats {
  totalRevenue:    number
  activeStudents:  number
  newApplications: number
  completionRate:  number
  monthlyGrowth:   { month: string; count: number }[]
  recentApplications: (Application & { user: Pick<User,'name'|'email'> })[]
}

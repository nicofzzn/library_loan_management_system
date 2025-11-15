import type { PaginationMeta } from "./interfaces"

export interface Member {
  id: number
  id_card_number: string
  name: string
  email: string
}

export interface GetMembersParams {
  page: number
  perPage?: number
}

export async function getMembers(
  {page, perPage}: GetMembersParams
): Promise<{ data: Member[]; pagination_meta: PaginationMeta }> {
  const params = new URLSearchParams({
    page: page.toString()
  })
  const res = await fetch(`http://localhost:3000/members?${params}`)
  const data = await res.json()
  return data
}

export interface CreateMemberPayload {
  id_card_number: string
  name: string
  email: string
}

export interface CreateMemberResponse {
  success: boolean
  data?: Member
  errors?: Record<string, string[]>
}

export async function createMember(params: CreateMemberPayload) {
  try {
    const res = await fetch('http://localhost:3000/members', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params)
    })
    const data = await res.json()

    return data
  } catch (error) {
    console.error(error)
  }
}

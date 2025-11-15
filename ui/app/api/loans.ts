import type { PaginationMeta } from "./interfaces"

export interface Loan {
  id: number
  member_id: number
  book_copy_id: number
  date_borrowed: string
  date_returned: string | null
  due_date: string
  member: {
    name: string
  }
  book_copy: {
    book: {
      title: string
    }
  }
}

export interface GetLoansParams {
  page: number
  perPage?: number
}

export async function getLoans(
  {page, perPage = 20}: GetLoansParams
): Promise<{ data: Loan[]; pagination_meta: PaginationMeta }> {
  const params = new URLSearchParams({
    page: page.toString(),
    per_page: perPage.toString()
  })
  const res = await fetch(`http://localhost:3000/loans?${params}`)
  const data = await res.json()
  return data
}

export interface CreateLoanPayload {
  member_id: number | string
  book_id: number | string
  due_date: string
}

export interface LoanResponse {
  success: boolean
  data?: Loan
  errors?: Record<string, string[]>
}

export async function createLoan(params: CreateLoanPayload) {
  try {
    const res = await fetch('http://localhost:3000/loans', {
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

export async function returnBook(loanId: number) {
  try {
    const res = await fetch(`http://localhost:3000/loans/${loanId}/return`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    const data = await res.json()

    return data
  } catch (error) {
    console.error(error)
  }
}

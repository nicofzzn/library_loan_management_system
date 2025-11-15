export interface Book {
  id: number
  isbn: string
  title: string
  stock: number
}

export interface PaginationMeta {
  current_page: number
  next_page: number | null
  prev_page: number | null
  per_page: number
  total_count: number
  total_page: number
}

export interface GetBooksParams {
  page: number
  perPage?: number
}

export async function getBooks(
  {page, perPage}: GetBooksParams
): Promise<{ data: Book[]; pagination_meta: PaginationMeta }> {
  const params = new URLSearchParams({
    page: page.toString()
  })
  const res = await fetch(`http://localhost:3000/books?${params}`)
  const data = await res.json()
  return data
}

export interface CreateBookPayload {
  title: string
  isbn: string
  stock: number
}

export interface CreateBookResponse {
  success: boolean
  data?: Book
  errors?: Record<string, string[]>
}

export async function createBook(params: CreateBookPayload) {
  try {
    const res = await fetch('http://localhost:3000/books', {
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


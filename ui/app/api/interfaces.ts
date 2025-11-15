export interface PaginationMeta {
  current_page: number
  next_page: number | null
  prev_page: number | null
  per_page: number
  total_count: number
  total_page: number
}
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import {
  getBooks,
  type Book,
} from '~/api/books'
import Table from './table'
import type { PaginationMeta } from '~/api/interfaces'

export default function () {
  const [books, setBooks] = useState<Book[]>([])
  const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(
    null
  )
  const [page, setPage] = useState(1)
  const changePage = (page: number) => {
    setPage(page)
  }

  useEffect(() => {
    getBooks({ page }).then((res) => {
      setBooks(res.data)
      setPaginationMeta(res.pagination_meta)
    })
  }, [page])

  return (
    <>
      <NavLink to="/books/new" className="btn btn-soft mb-2">
        Add New Book
      </NavLink>

      {paginationMeta && (
        <Table
          books={books}
          paginationMeta={paginationMeta}
          changePage={changePage}
        ></Table>
      )}
    </>
  )
}

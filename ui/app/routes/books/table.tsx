import { type Book } from '~/api/books'
import type { PaginationMeta } from '~/api/interfaces'

export default function Table({
  books,
  paginationMeta,
  changePage,
}: {
  books: Book[]
  paginationMeta: PaginationMeta
  changePage: (page: number) => void
}) {
  return (
    <>
      <table className="table table-xs">
        <thead>
          <tr>
            <th className="w-2/6">ISBN</th>
            <th className="w-3/6">Title</th>
            <th className="w-1/6">Stock</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.isbn}>
              <td>{book.isbn}</td>
              <td>{book.title}</td>
              <td>{book.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-center join my-2">
        <button
          className="join-item btn btn-sm"
          disabled={paginationMeta.prev_page ? false : true}
          onClick={() =>
            paginationMeta.prev_page && changePage(paginationMeta.prev_page)
          }
        >
          «
        </button>
        <button className="join-item btn btn-sm btn-active">
          Page {paginationMeta.current_page}
        </button>
        <button
          className="join-item btn btn-sm"
          disabled={paginationMeta.next_page ? false : true}
          onClick={() =>
            paginationMeta.next_page && changePage(paginationMeta.next_page)
          }
        >
          »
        </button>
      </div>
    </>
  )
}

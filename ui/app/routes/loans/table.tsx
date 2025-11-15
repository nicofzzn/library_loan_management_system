import type { PaginationMeta } from '~/api/interfaces'
import type { Loan } from '~/api/loans'
import ReturnDateTD from './returnDateTd'

export function formatDate(date: string) {
  return new Date(date).toLocaleString()
}

function isLate(due_date: string, date_returned: string | null) {
  const today = new Date()
  const dueDate = new Date(due_date)
  const dateReturned = date_returned ? new Date(date_returned) : null
  if (today > dueDate) return true
  if (!dateReturned) return false
  return dateReturned > dueDate
}

export default function Table({
  loans,
  paginationMeta,
  changePage,
}: {
  loans: Loan[]
  paginationMeta: PaginationMeta
  changePage: (page: number) => void
}) {
  return (
    <>
      <table className="table table-xs">
        <thead>
          <tr>
            <th className="w-1/5">Book</th>
            <th className="w-1/5">Member</th>
            <th className="w-1/5">Date Borrowed</th>
            <th className="w-1/5">Due Date</th>
            <th className="w-1/5">Date Returned</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr
              key={loan.id}
              className={
                isLate(loan.due_date, loan.date_returned) ? 'bg-error' : ''
              }
            >
              <td>{loan.book_copy.book.title}</td>
              <td>{loan.member.name}</td>
              <td>
                {loan.date_borrowed ? formatDate(loan.date_borrowed) : ''}
              </td>
              <td>{loan.due_date ? formatDate(loan.due_date) : ''}</td>
              <ReturnDateTD loan={loan} />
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

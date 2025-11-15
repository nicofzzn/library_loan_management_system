import { returnBook, type Loan, type LoanResponse } from '~/api/loans'
import { formatDate } from './table'
import { useState } from 'react'

export default function ReturnDateTD({ loan }: { loan: Loan }) {
  const [dateReturned, setDateReturned] = useState<string | null>(
    loan.date_returned
  )

  const handleReturn = async (loanId: number) => {
    try {
      const res = await returnBook(loanId) as LoanResponse
      if (res.success) {
        setDateReturned(res.data!.date_returned)
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <td className="text-center">
      {dateReturned ? (
        formatDate(dateReturned)
      ) : (
        <button
          className="btn btn-soft btn-xs"
          onClick={() => handleReturn(loan.id)}
        >
          Return Book
        </button>
      )}
    </td>
  )
}

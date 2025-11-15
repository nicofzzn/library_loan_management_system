import type { Loan } from '~/api/loans'
import { formatDate } from './table'

export default function ReturnDateTD({ loan }: { loan: Loan }) {
  return (
    <td className="text-center">
      {loan.date_returned ? (
        formatDate(loan.date_returned)
      ) : (
        <button className="btn btn-soft btn-xs">Return Book</button>
      )}
    </td>
  )
}

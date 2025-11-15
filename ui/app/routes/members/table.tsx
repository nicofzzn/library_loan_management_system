import type { PaginationMeta } from '~/api/interfaces'
import type { Member } from '~/api/members'

export default function Table({
  members,
  paginationMeta,
  changePage,
}: {
  members: Member[]
  paginationMeta: PaginationMeta
  changePage: (page: number) => void
}) {
  return (
    <>
      <table className="table table-xs">
        <thead>
          <tr>
            <th className="w-2/6">ID Card Number</th>
            <th className="w-3/6">Name</th>
            <th className="w-1/6">Email</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.id_card_number}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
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

import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { getMembers, type Member } from '~/api/members'
import type { PaginationMeta } from '~/api/interfaces'
import Table from './table'

export default function () {
  const [members, setMembers] = useState<Member[]>([])
  const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(
    null
  )
  const [page, setPage] = useState(1)
  const changePage = (page: number) => {
    setPage(page)
  }

  useEffect(() => {
    getMembers({ page }).then((res) => {
      setMembers(res.data)
      setPaginationMeta(res.pagination_meta)
    })
  }, [page])

  return (
    <>
      <NavLink to="/members/new" className="btn btn-soft mb-2">
        Add New Member
      </NavLink>
      
      {paginationMeta && (
        <Table
          members={members}
          paginationMeta={paginationMeta}
          changePage={changePage}
        ></Table>
      )}
    </>
  )
}

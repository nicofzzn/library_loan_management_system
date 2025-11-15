import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { getLoans, type Loan } from '~/api/loans'
import type { PaginationMeta } from '~/api/interfaces'
import Table from './table'

export default function () {
  const [loans, setLoans] = useState<Loan[]>([])
  const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(
    null
  )
  const [page, setPage] = useState(1)
  const changePage = (page: number) => {
    setPage(page)
  }

  useEffect(() => {
    getLoans({ page, perPage: 10 }).then((res) => {
      setLoans(res.data)
      setPaginationMeta(res.pagination_meta)
    })
  }, [page])

  return (
    <>
      <NavLink to="/loans/new" className="btn btn-soft mb-2">
        Add New Loan
      </NavLink>
            
      {paginationMeta && (
        <Table
          loans={loans}
          paginationMeta={paginationMeta}
          changePage={changePage}
        ></Table>
      )}
    </>
  )
}

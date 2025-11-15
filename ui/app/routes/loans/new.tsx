import { NavLink } from 'react-router'
import { useEffect, useState, type FormEventHandler } from 'react'
import { createLoan, type CreateLoanResponse } from '~/api/loans'
import { getMembers, type Member } from '~/api/members'
import { getBooks, type Book } from '~/api/books'

export default function () {
  const [memberId, setMemberId] = useState('')
  const [bookId, setBookId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string[]> | null>(null)
  const [successAlert, setSuccessAlert] = useState('')
  const [members, setMembers] = useState<Member[]>([])
  const [books, setBooks] = useState<Book[]>([])

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault()

    try {
      console.log('submitting form')
      // reset form state
      setSubmitting(true)
      setErrors(null)
      setSuccessAlert('')

      const res = (await createLoan({
        member_id: memberId,
        book_id: bookId,
        due_date: dueDate,
      })) as CreateLoanResponse

      if (res.success) {
        setSuccessAlert('Loan created successfully')
        // clear form
        setBookId('')
        setMemberId('')
        setDueDate('')
      } else {
        setErrors(res.errors as Record<string, string[]>)
      }
    } catch (error: unknown) {
      alert(error)
    } finally {
      setSubmitting(false)
    }
  }

  const getError = (field: string) => {
    const err = errors || {}
    return err[field] || []
  }

  useEffect(() => {
    getMembers({ page: -1 }).then((res) => {
      setMembers(res.data)
    })

    getBooks({ page: -1 }).then((res) => {
      setBooks(res.data)
    })
  }, [])

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="m-1">
          {successAlert && (
            <div role="alert" className="alert alert-success w-80">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 shrink-0 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{successAlert}</span>
            </div>
          )}

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Member</legend>
            <select
              className="select"
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
            >
              <option disabled={true} value={''}>
                Select Member
              </option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
            {getError('member_id').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Book</legend>
            <select
              className="select"
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
            >
              <option disabled={true} value={''}>
                Select Book
              </option>
              {books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>
            {getError('book_id').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>

          <fieldset className="fieldset mb-2">
            <legend className="fieldset-legend">Due Date</legend>
            <input
              name="due_date"
              type="datetime-local"
              className={
                'input ' +
                (getError('due_date').length > 0 ? 'input-error' : '')
              }
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              disabled={submitting}
            />
            {getError('due_date').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>

          <NavLink to="/members" className="btn btn-soft me-1">
            Back
          </NavLink>
          <button
            type="submit"
            className="btn btn-soft btn-primary"
            disabled={submitting}
          >
            Create
          </button>
        </div>
      </form>
    </>
  )
}

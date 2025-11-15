import { NavLink } from 'react-router'
import { useState, type FormEventHandler } from 'react'
import {
  createBook,
  type CreateBookPayload,
  type CreateBookResponse,
} from '~/api/books'

export default function () {
  const [title, setTitle] = useState('')
  const [isbn, setIsbn] = useState('')
  const [stock, setStock] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string[]> | null>(null)
  const [successAlert, setSuccessAlert] = useState('')

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault()

    try {
      console.log('submitting form')
      // reset form state
      setSubmitting(true)
      setErrors(null)
      setSuccessAlert('')

      const res = (await createBook({
        title,
        isbn,
        stock,
      } as CreateBookPayload)) as CreateBookResponse

      if (res.success) {
        setSuccessAlert('Book created successfully')
        // clear form
        setTitle('')
        setIsbn('')
        setStock(0)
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
            <legend className="fieldset-legend">Book Title</legend>
            <input
              name="title"
              type="text"
              className={
                'input ' + (getError('title').length > 0 ? 'input-error' : '')
              }
              placeholder="Type Book Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={submitting}
            />
            {getError('title').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">ISBN</legend>
            <input
              name="isbn"
              type="text"
              className={
                'input ' + (getError('isbn').length > 0 ? 'input-error' : '')
              }
              placeholder="Type ISBN"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
              disabled={submitting}
            />
            {getError('isbn').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>
          <fieldset className="fieldset mb-2">
            <legend className="fieldset-legend">Stock</legend>
            <input
              name="stock"
              type="number"
              min={0}
              className={
                'input ' + (getError('stock').length > 0 ? 'input-error' : '')
              }
              placeholder="Type here"
              value={stock}
              onChange={(e) => setStock(+e.target.value)}
              disabled={submitting}
            />
            {getError('stock').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>

          <NavLink to="/books" className="btn btn-soft me-1">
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

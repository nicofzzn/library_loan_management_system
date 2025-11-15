import { NavLink } from 'react-router'
import { useState, type FormEventHandler } from 'react'
import {
  createMember,
  type CreateMemberPayload,
  type CreateMemberResponse,
} from '~/api/members'

export default function () {
  const [name, setName] = useState('')
  const [idCardNumber, setIdCardNumber] = useState('')
  const [email, setEmail] = useState('')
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

      const res = (await createMember({
        id_card_number: idCardNumber,
        name,
        email,
      } as CreateMemberPayload)) as CreateMemberResponse

      if (res.success) {
        setSuccessAlert('Member created successfully')
        // clear form
        setIdCardNumber('')
        setName('')
        setEmail('')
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
            <legend className="fieldset-legend">ID Card Number</legend>
            <input
              name="id_card_number"
              type="text"
              className={
                'input ' + (getError('id_card_number').length > 0 ? 'input-error' : '')
              }
              placeholder="Type ID Card Number"
              value={idCardNumber}
              onChange={(e) => setIdCardNumber(e.target.value)}
              disabled={submitting}
            />
            {getError('id_card_number').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Name</legend>
            <input
              name="name"
              type="text"
              className={
                'input ' + (getError('name').length > 0 ? 'input-error' : '')
              }
              placeholder="Type Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={submitting}
            />
            {getError('name').map((msg) => (
              <p className="label text-error" key={msg}>
                {msg}
              </p>
            ))}
          </fieldset>
          <fieldset className="fieldset mb-2">
            <legend className="fieldset-legend">Email</legend>
            <input
              name="email"
              type="email"
              className={
                'input ' + (getError('email').length > 0 ? 'input-error' : '')
              }
              placeholder="Type Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
            />
            {getError('email').map((msg) => (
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

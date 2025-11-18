import React from 'react'
import { useForm } from '@inertiajs/react'
import { Link } from '@inertiajs/react'
import { usePage } from '@inertiajs/react'

export default function Edit() {
  const { props } = usePage()
  const { user } = props

  const { data, setData, put, processing, errors } = useForm({
    name: user.name,
    email: user.email,
  })

  function submit(e) {
    e.preventDefault()
    put(`/users/${user.id}`)
  }

  return (
    <div>
      <h1>Edit User</h1>
      <form onSubmit={submit}>
        <div>
          <label>Name</label>
          <input value={data.name} onChange={e => setData('name', e.target.value)} />
          {errors.name && <div>{errors.name}</div>}
        </div>

        <div>
          <label>Email</label>
          <input value={data.email} onChange={e => setData('email', e.target.value)} />
          {errors.email && <div>{errors.email}</div>}
        </div>

        <button disabled={processing}>Update</button>
      </form>
      <Link href="/users">Back</Link>
    </div>
  )
}

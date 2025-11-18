import React from 'react'
import { useForm } from '@inertiajs/react'
import { Link } from '@inertiajs/react'

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
  })

  function submit(e) {
    e.preventDefault()
    post('/users')
  }

  return (
    <div>
      <h1>Create User</h1>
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

        <button disabled={processing}>Save</button>
      </form>
      <Link href="/users">Back</Link>
    </div>
  )
}

import React from 'react'
import { Link, usePage } from '@inertiajs/react'
import { Inertia } from '@inertiajs/inertia'

export default function Index() {
  const { props } = usePage()
  const { users, filters, flash } = props
  const items = users?.data ?? users

  function destroy(id) {
    if (!confirm('Delete this user?')) return
    Inertia.delete(`/users/${id}`)
  }

  return (
    <div>
      <h1>Users</h1>
      {flash?.success && <div>{flash.success}</div>}
      <div>
        <Link href="/users/create">Create</Link>
      </div>

      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <Link href={`/users/${u.id}/edit`}>Edit</Link>
                <button onClick={() => destroy(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Simple pagination links (Inertia makes full paginator available) */}
      <div>
        {users.prev_page_url && <Link href={users.prev_page_url}>Prev</Link>}
        <span> Page {users.current_page} of {users.last_page} </span>
        {users.next_page_url && <Link href={users.next_page_url}>Next</Link>}
      </div>
    </div>
  )
}

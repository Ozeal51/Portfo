import React from 'react'
import { useAuth } from '../auth/AuthProvider'

export default function Dashboard() {
  const { user, signout } = useAuth()

  return (
    <div className="container py-5">
      <h2>Dashboard</h2>
      <p>Welcome, {user?.email}</p>
      <button className="btn btn-outline-secondary" onClick={() => signout()}>
        Sign out
      </button>
    </div>
  )
}

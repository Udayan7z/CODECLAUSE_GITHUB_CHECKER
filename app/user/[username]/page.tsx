'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { getUser } from '@/lib/github'
import ProfileCard from '@/components/profilecard'

export default function UserPage() {
  const { username } = useParams<{ username: string }>()
  const [user, setUser] = useState<any>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await getUser(username)
        setUser(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [username])

  if (loading) return <div className="card small">Loading user...</div>
  if (error) return <div className="card small">Error: {error}</div>
  if (!user) return <div className="card small">User not found</div>

  return (
    <section>
      <ProfileCard user={user} />
    </section>
  )
}

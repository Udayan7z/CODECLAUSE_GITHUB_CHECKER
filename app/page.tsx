'use client'

import { useState } from 'react'
import SearchBar from '@/components/searchbar'
import RepoCard from '@/components/repocard'
import { searchRepos } from '@/lib/github'

export default function HomePage() {
  const [repos, setRepos] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  const handleSearch = async (q: string) => {
    if (!q.trim()) return
    setQuery(q)
    setLoading(true)
    setError('')
    try {
      const data = await searchRepos(q)
      setRepos(data.items || [])
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <SearchBar onSearch={handleSearch} />
      {loading && <div className="card small">Searching...</div>}
      {error && <div className="card small">Error: {error}</div>}
      {!loading && !error && repos.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h2>Results for “{query}”</h2>
          <div className="repo-list">
            {repos.map((r) => (
              <RepoCard key={r.id} repo={r} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

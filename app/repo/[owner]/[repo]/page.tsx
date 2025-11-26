'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { getRepo, getReadme } from '@/lib/github'

export default function RepoPage() {
  const { owner, repo } = useParams<{ owner: string; repo: string }>()
  const [data, setData] = useState<any>(null)
  const [readme, setReadme] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRepo() {
      try {
        const repoData = await getRepo(owner, repo)
        setData(repoData)
        const readmeText = await getReadme(owner, repo)
        setReadme(readmeText)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchRepo()
  }, [owner, repo])

  if (loading) return <div className="card small">Loading repository...</div>
  if (error) return <div className="card small">Error: {error}</div>
  if (!data) return <div className="card small">Repository not found</div>

  return (
    <section>
      <div className="card">
        <div style={{ display: 'flex', gap: 12 }}>
          <img src={data.owner.avatar_url} alt="owner" className="avatar" />
          <div className="col">
            <h2 style={{ margin: 0 }}>{data.full_name}</h2>
            <div className="small">{data.description}</div>

            <div className="row" style={{ marginTop: 8 }}>
              <div className="badge mr">⭐ {data.stargazers_count}</div>
              <div className="badge mr">🍴 {data.forks_count}</div>
              <div className="badge">License: {data.license?.spdx_id || '—'}</div>
            </div>

            <div className="small" style={{ marginTop: 8 }}>
              Default branch: {data.default_branch}
            </div>
            <div className="small" style={{ marginTop: 8 }}>
              Open issues: {data.open_issues_count}
            </div>
            <div style={{ marginTop: 8 }}>
              <Link href={`/user/${data.owner.login}`} className="small">
                View owner profile
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>README</h3>
        {readme ? (
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 13 }}>
            {readme.substring(0, 5000)}
          </pre>
        ) : (
          <div className="small">README preview not available.</div>
        )}
      </div>
    </section>
  )
}

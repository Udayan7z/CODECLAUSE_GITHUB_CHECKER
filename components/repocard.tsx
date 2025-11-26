'use client'

import Link from 'next/link'

export default function RepoCard({ repo }: { repo: any }) {
  return (
    <div className="card">
      <Link href={`/repo/${repo.owner.login}/${repo.name}`}>
        <h3>{repo.full_name}</h3>
      </Link>
      <p className="small">{repo.description || 'No description'}</p>
      <div className="row small">
        <span>⭐ {repo.stargazers_count}</span>
        <span>🍴 {repo.forks_count}</span>
      </div>
    </div>
  )
}

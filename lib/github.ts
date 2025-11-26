const GITHUB_API = 'https://api.github.com'

export async function searchRepos(query: string, page = 1) {
  const res = await fetch(`${GITHUB_API}/search/repositories?q=${encodeURIComponent(query)}&page=${page}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
  return res.json()
}

export async function getRepo(owner: string, repo: string) {
  const res = await fetch(`${GITHUB_API}/repos/${owner}/${repo}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`Repo not found`)
  return res.json()
}

export async function getReadme(owner: string, repo: string) {
  const res = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/readme`, {
    headers: { Accept: 'application/vnd.github.raw' },
  })
  return res.ok ? res.text() : null
}

export async function getUser(username: string) {
  const res = await fetch(`${GITHUB_API}/users/${username}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`User not found`)
  return res.json()
}

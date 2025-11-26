'use client'

export default function ProfileCard({ user }: { user: any }) {
  return (
    <div className="card profile-card">
      <img src={user.avatar_url} alt="avatar" className="avatar" />
      <div>
        <h2>{user.name || user.login}</h2>
        <p className="small">{user.bio || 'No bio available'}</p>
        <p className="small">Followers: {user.followers} | Following: {user.following}</p>
        <p className="small">Public Repos: {user.public_repos}</p>
        <a href={user.html_url} target="_blank" rel="noreferrer" className="small link">
          View on GitHub
        </a>
      </div>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './Report.css'

function Report() {
  const { username } = useParams()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [toast, setToast] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
        ])
        if (!profileRes.ok) throw new Error('User not found')
        const profileData = await profileRes.json()
        const reposData = await reposRes.json()
        setProfile(profileData)
        setRepos(reposData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [username])

  const getLanguages = () => {
    const langs = {}
    repos.forEach(repo => {
      if (repo.language) {
        langs[repo.language] = (langs[repo.language] || 0) + 1
      }
    })
    const total = Object.values(langs).reduce((a, b) => a + b, 0)
    return Object.entries(langs)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang, count]) => ({
        lang,
        pct: Math.round((count / total) * 100)
      }))
  }

  const getTopRepos = () => {
    return [...repos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 3)
  }

  const getHiringScore = () => {
    let score = 40
    if (repos.length > 5) score += 15
    if (repos.length > 10) score += 10
    if (profile.bio) score += 10
    if (profile.location) score += 5
    if (profile.followers > 10) score += 10
    const hasReadme = repos.some(r => r.description)
    if (hasReadme) score += 10
    return Math.min(score, 100)
  }

  const getConsistencyScore = () => {
    const recentRepos = repos.filter(r => {
      const updated = new Date(r.updated_at)
      const sixMonthsAgo = new Date()
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
      return updated > sixMonthsAgo
    })
    return Math.min(Math.round((recentRepos.length / Math.max(repos.length, 1)) * 100), 100)
  }

  const getQualityScore = () => {
    const withDesc = repos.filter(r => r.description).length
    return Math.min(Math.round((withDesc / Math.max(repos.length, 1)) * 100), 100)
  }

  const getPersonality = () => {
    const langs = getLanguages()
    if (langs.length === 0) return 'The Explorer'
    const top = langs[0].lang
    if (top === 'HTML' || top === 'CSS') return 'The Craftsman'
    if (top === 'JavaScript' || top === 'TypeScript') return 'The Builder'
    if (top === 'Python') return 'The Thinker'
    if (top === 'Java' || top === 'C++') return 'The Architect'
    return 'The Explorer'
  }

  const getRoadmap = () => {
    const langs = getLanguages().map(l => l.lang)
    const hasReact = repos.some(r =>
      r.name.toLowerCase().includes('react') ||
      r.topics?.includes('react')
    )
    const hasBackend = langs.includes('Python') || langs.includes('Java') || langs.includes('PHP')
    const hasJS = langs.includes('JavaScript') || langs.includes('TypeScript')
    const lowQuality = getQualityScore() < 50
    const lowRepos = repos.length < 5
    const hasAI = repos.some(r =>
      r.description?.toLowerCase().includes('ai') ||
      r.description?.toLowerCase().includes('ml')
    )

    const missions = []

    if (lowRepos) {
      missions.push({
        level: 'L1',
        title: 'Repo Builder',
        subtitle: 'Start here',
        desc: 'Mission: Create at least 5 public repositories showing different skills. Quality over quantity.',
        meta: 'Reward: Unlocks "Active Developer" badge · Est. 2 weeks',
        color: '#7c3aed',
        status: 'active',
        progress: Math.round((repos.length / 5) * 100)
      })
    } else if (!hasReact && hasJS) {
      missions.push({
        level: 'L1',
        title: 'React Initiate',
        subtitle: 'Current level — in progress',
        desc: 'Mission: Build 2 React projects with hooks and component structure. Deploy on Vercel.',
        meta: 'Reward: Unlocks "Frontend Pro" badge · Est. 3 weeks',
        color: '#7c3aed',
        status: 'active',
        progress: 35
      })
    } else if (hasReact) {
      missions.push({
        level: 'L1',
        title: 'React Pro',
        subtitle: 'Level complete!',
        desc: 'Mission complete! You have React projects. Now focus on advanced patterns — Context, custom hooks, performance.',
        meta: 'Reward: "React Developer" badge unlocked ✓',
        color: '#059669',
        status: 'active',
        progress: 100
      })
    } else {
      missions.push({
        level: 'L1',
        title: 'JavaScript Foundation',
        subtitle: 'Start here',
        desc: 'Mission: Build 3 JavaScript projects — a todo app, weather app, and one API project.',
        meta: 'Reward: Unlocks "JS Developer" badge · Est. 3 weeks',
        color: '#7c3aed',
        status: 'active',
        progress: 20
      })
    }

    if (lowQuality) {
      missions.push({
        level: 'L2',
        title: 'Documentation Master',
        subtitle: 'Unlocks after Level 1',
        desc: `Mission: Add proper README files to all your repos. ${repos.filter(r => !r.description).length} repos are missing descriptions right now.`,
        meta: 'Reward: Unlocks "Professional Dev" badge · Est. 1 week',
        color: '#a78bfa',
        status: 'locked'
      })
    } else if (!hasBackend) {
      missions.push({
        level: 'L2',
        title: 'API Connector',
        subtitle: 'Unlocks after Level 1',
        desc: 'Mission: Integrate a real public API into your React app. Handle loading, error, and success states cleanly.',
        meta: 'Reward: Unlocks "Full-Stack Starter" badge · Est. 2 weeks',
        color: '#a78bfa',
        status: 'locked'
      })
    } else {
      missions.push({
        level: 'L2',
        title: 'Backend Explorer',
        subtitle: 'Unlocks after Level 1',
        desc: 'Mission: Build a REST API with Node.js or Python. Connect it to a React frontend. Deploy both.',
        meta: 'Reward: Unlocks "Full-Stack Developer" badge · Est. 3 weeks',
        color: '#a78bfa',
        status: 'locked'
      })
    }

    if (!hasAI) {
      missions.push({
        level: 'L3',
        title: 'AI Builder',
        subtitle: 'Unlocks after Level 2',
        desc: 'Mission: Build a project using Claude or OpenAI API. Show prompt design + response handling in your code.',
        meta: 'Reward: Unlocks "AI Developer" badge · Est. 3 weeks',
        color: '#ddd6fe',
        status: 'locked'
      })
    } else {
      missions.push({
        level: 'L3',
        title: 'AI Expert',
        subtitle: 'Unlocks after Level 2',
        desc: 'Mission: Level up your AI project — add streaming responses, prompt engineering, and a polished UI.',
        meta: 'Reward: Unlocks "AI Expert" badge · Est. 2 weeks',
        color: '#ddd6fe',
        status: 'locked'
      })
    }

    return missions
  }

  const handleShare = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    setToast(true)
    setTimeout(() => setToast(false), 3000)
  }

  if (loading) return (
  <div style={{
    minHeight: '100vh',
    background: '#0f0a1e',
    backgroundImage: 'radial-gradient(ellipse at 50% 40%, #2d1b69 0%, #0f0a1e 70%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Inter, sans-serif',
    textAlign: 'center',
    gap: '24px'
  }}>
    <div style={{
      width: '48px',
      height: '48px',
      border: '3px solid #2d1b69',
      borderTop: '3px solid #7c3aed',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }}/>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
    <div>
      <p style={{
        fontSize: '20px',
        fontWeight: '700',
        color: '#ffffff',
        margin: '0 0 8px',
        letterSpacing: '-0.5px'
      }}>Analyzing {username}</p>
      <p style={{
        fontSize: '14px',
        color: '#6d5fa0',
        margin: '0'
      }}>Fetching GitHub data + generating insights...</p>
    </div>
  </div>
)

  if (error) return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0f0a1e',
      color: '#f87171',
      fontSize: '18px',
      fontFamily: 'Inter, sans-serif',
      flexDirection: 'column',
      gap: '16px'
    }}>
      <p>{error}</p>
      <span
        onClick={() => navigate('/')}
        style={{ color: '#a78bfa', cursor: 'pointer', fontSize: '14px' }}
      >
        ← Go back
      </span>
    </div>
  )

  const languages = getLanguages()
  const topRepos = getTopRepos()
  const hiringScore = getHiringScore()
  const consistencyScore = getConsistencyScore()
  const qualityScore = getQualityScore()
  const personality = getPersonality()
  const roadmap = getRoadmap()

  return (
    <div className="report">

      {/* Navbar */}
      <nav className="report-nav">
        <span className="report-nav-logo" onClick={() => navigate('/')}>DevMirror</span>
        <div style={{display:'flex', gap:'12px', alignItems:'center'}}>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'transparent',
              border: '1px solid #ede9fe',
              color: '#7c3aed',
              padding: '8px 20px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            ← Back to Home
          </button>
          <button className="report-nav-btn" onClick={handleShare}>Share Report</button>
        </div>
      </nav>

      {/* Profile Header */}
      <div className="profile-header">
        <img src={profile.avatar_url} alt={profile.name} className="profile-avatar" />
        <div className="profile-info">
          <h1 className="profile-name">{profile.name || username}</h1>
          <p className="profile-username">@{profile.login} · {profile.location || 'Location not set'}</p>
          <p className="profile-bio">{profile.bio || 'No bio available'}</p>
        </div>
        <div className="profile-badges">
          <span className="badge badge-purple">{personality}</span>
          <span className="badge badge-green">Active</span>
          <span className="badge badge-orange">{profile.public_repos} Repos</span>
        </div>
      </div>

      <div className="dashboard">

        {/* Score Cards */}
        <div className="scores-row">
          <div className="score-card">
            <p className="score-label">Hiring Score</p>
            <p className="score-value purple">{hiringScore}<span style={{fontSize:'14px'}}>/100</span></p>
            <p className="score-sub">Based on profile strength</p>
          </div>
          <div className="score-card">
            <p className="score-label">Consistency</p>
            <p className="score-value green">{consistencyScore}<span style={{fontSize:'14px'}}>/100</span></p>
            <p className="score-sub">Recent activity score</p>
          </div>
          <div className="score-card">
            <p className="score-label">Project Quality</p>
            <p className="score-value orange">{qualityScore}<span style={{fontSize:'14px'}}>/100</span></p>
            <p className="score-sub">README & descriptions</p>
          </div>
          <div className="score-card">
            <p className="score-label">Personality</p>
            <p className="score-value blue" style={{fontSize:'16px', paddingTop:'6px'}}>{personality}</p>
            <p className="score-sub">Based on code patterns</p>
          </div>
        </div>

        {/* Language + Stats */}
        <div className="middle-row">
          <div className="db-card">
            <p className="db-card-title">Tech stack — language breakdown</p>
            {languages.length > 0 ? languages.map(({ lang, pct }) => (
              <div className="lang-row" key={lang}>
                <span className="lang-name">{lang}</span>
                <div className="lang-track">
                  <div className="lang-fill" style={{ width: `${pct}%` }}></div>
                </div>
                <span className="lang-pct">{pct}%</span>
              </div>
            )) : <p style={{color:'#9ca3af', fontSize:'13px'}}>No language data available</p>}
          </div>

          <div className="db-card">
            <p className="db-card-title">Profile stats</p>
            <div className="lang-row">
              <span className="lang-name">Followers</span>
              <div className="lang-track">
                <div className="lang-fill" style={{ width: `${Math.min(profile.followers * 2, 100)}%` }}></div>
              </div>
              <span className="lang-pct">{profile.followers}</span>
            </div>
            <div className="lang-row">
              <span className="lang-name">Following</span>
              <div className="lang-track">
                <div className="lang-fill" style={{ width: `${Math.min(profile.following * 2, 100)}%`, background:'#a78bfa' }}></div>
              </div>
              <span className="lang-pct">{profile.following}</span>
            </div>
            <div className="lang-row">
              <span className="lang-name">Public Repos</span>
              <div className="lang-track">
                <div className="lang-fill" style={{ width: `${Math.min(profile.public_repos * 5, 100)}%`, background:'#059669' }}></div>
              </div>
              <span className="lang-pct">{profile.public_repos}</span>
            </div>
          </div>
        </div>

        {/* Top Repos */}
        <div className="repos-row">
          <div className="db-card">
            <p className="db-card-title">Top repos — AI picked</p>
            <div className="repos-grid">
              {topRepos.length > 0 ? topRepos.map(repo => (
                <div className="repo-card" key={repo.id}>
                  <p className="repo-name">{repo.name}</p>
                  <p className="repo-desc">{repo.description || 'No description available'}</p>
                  <div className="repo-tags">
                    {repo.language && <span className="repo-tag">{repo.language}</span>}
                    <span className="repo-tag">⭐ {repo.stargazers_count}</span>
                  </div>
                </div>
              )) : <p style={{color:'#9ca3af', fontSize:'13px'}}>No public repos found</p>}
            </div>
          </div>
        </div>

        {/* Roadmap */}
        <div className="roadmap-card">
          <p className="db-card-title">Gamified learning roadmap</p>
          {roadmap.map((mission, index) => (
            <div
              className="mission"
              key={index}
              style={{opacity: index === 0 ? 1 : index === 1 ? 0.8 : 0.6}}
            >
              <div className="mission-header">
                <div className="mission-left">
                  <div
                    className="level-circle"
                    style={{
                      background: mission.color,
                      color: mission.level === 'L3' ? '#7c3aed' : 'white'
                    }}
                  >
                    {mission.level}
                  </div>
                  <div>
                    <p className="mission-title">{mission.title}</p>
                    <p className="mission-subtitle">{mission.subtitle}</p>
                  </div>
                </div>
                <span className={`mission-status ${mission.status === 'active' ? 'status-active' : 'status-locked'}`}>
                  {mission.status === 'active' ? 'In Progress' : 'Locked'}
                </span>
              </div>
              <p className="mission-desc">{mission.desc}</p>
              {mission.progress !== undefined && (
                <>
                  <div className="mission-progress">
                    <div className="mission-progress-fill" style={{width:`${mission.progress}%`}}></div>
                  </div>
                  <p className="mission-meta">{mission.progress}% complete · {mission.meta}</p>
                </>
              )}
              {mission.progress === undefined && (
                <p className="mission-meta">{mission.meta}</p>
              )}
            </div>
          ))}
        </div>

        {/* AI Summary */}
        <div className="summary-card">
          <p className="db-card-title">AI Summary</p>
          <p className="summary-text">
            {profile.name || username} shows a {personality} coding style with {profile.public_repos} public repositories.
            Hiring score is {hiringScore}/100 based on profile completeness and activity.
            {qualityScore < 50 ? ' Adding descriptions to repos will significantly improve project quality score.' : ' Good project documentation detected.'}
            {consistencyScore > 60 ? ' Strong consistency in recent commits shows active development habits.' : ' Increasing commit frequency will boost consistency score.'}
            {' '}Focus on the Level 1-3 roadmap to become competitive for mid-senior roles within 2-3 months.
          </p>
        </div>

        {/* Share Button */}
        <button className="share-btn" onClick={handleShare}>
          Share My DevMirror Report
        </button>

      </div>

      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed',
          bottom: '32px',
          right: '32px',
          background: '#7c3aed',
          color: 'white',
          padding: '14px 24px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: '600',
          fontFamily: 'Inter, sans-serif',
          boxShadow: '0 8px 32px rgba(124, 58, 237, 0.4)',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          ✓ Link copied to clipboard!
        </div>
      )}

    </div>
  )
}

export default Report
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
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
      padding: '24px'
    }}>
      <p style={{
        fontSize: '120px',
        fontWeight: '800',
        color: '#2d1b69',
        margin: '0',
        lineHeight: '1',
        letterSpacing: '-4px'
      }}>404</p>

      <h1 style={{
        fontSize: '24px',
        fontWeight: '700',
        color: '#ffffff',
        margin: '16px 0 8px',
        letterSpacing: '-0.5px'
      }}>Username not found</h1>

      <p style={{
        fontSize: '15px',
        color: '#6d5fa0',
        margin: '0 0 32px',
        maxWidth: '320px',
        lineHeight: '1.6'
      }}>
        That GitHub profile doesn't exist or is private. Check the username and try again.
      </p>

      <button
        onClick={() => navigate('/')}
        style={{
          background: '#7c3aed',
          color: 'white',
          padding: '14px 32px',
          borderRadius: '10px',
          fontSize: '15px',
          fontWeight: '600',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        ← Try another username
      </button>

      <p style={{
        color: '#4a3f6b',
        fontSize: '13px',
        marginTop: '48px'
      }}>
        DevMirror — See your developer self, clearly.
      </p>
    </div>
  )
}

export default NotFound
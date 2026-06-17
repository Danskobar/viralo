'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignup = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }
    window.location.href = '/dashboard'
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <a href="/" style={styles.logoRow}>
          <div style={styles.logoMark}>V</div>
          <span style={styles.logoText}>Viralo</span>
        </a>
        <h1 style={styles.title}>Create your account</h1>
        <p style={styles.subtitle}>Start automating your content today</p>

        <div style={styles.field}>
          <label style={styles.label}>Full name</label>
          <input
            style={styles.input}
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Min 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.button} onClick={handleSignup} disabled={loading}>
          {loading ? 'Creating account...' : 'Create account'}
        </button>

        <p style={styles.footer}>
          Already have an account?{' '}
          <a href="/login" style={styles.link}>Sign in</a>
        </p>
      </div>
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  card: {
    background: 'var(--black-2)',
    border: '0.5px solid var(--border-faint)',
    borderRadius: '14px',
    padding: '32px',
    width: '100%',
    maxWidth: '400px',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '28px',
  },
  logoMark: {
    width: '30px',
    height: '30px',
    borderRadius: '8px',
    background: 'var(--gold)',
    color: 'var(--black)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '15px',
  },
  logoText: {
    fontWeight: 700,
    fontSize: '16px',
    color: 'var(--white)',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: 700,
    marginBottom: '6px',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--white-dim)',
    marginBottom: '24px',
  },
  field: {
    marginBottom: '16px',
  },
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: 500,
    color: 'var(--white-dim)',
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '0.5px solid var(--border-faint)',
    background: 'var(--black-3)',
    color: 'var(--white)',
    fontSize: '14px',
    outline: 'none',
  },
  error: {
    color: '#ff6b6b',
    fontSize: '13px',
    marginBottom: '12px',
  },
  button: {
    width: '100%',
    padding: '11px',
    borderRadius: '8px',
    background: 'var(--gold)',
    color: 'var(--black)',
    border: 'none',
    fontSize: '15px',
    fontWeight: 600,
    marginTop: '4px',
  },
  footer: {
    fontSize: '13px',
    textAlign: 'center',
    marginTop: '20px',
    color: 'var(--white-dim)',
  },
  link: {
    color: 'var(--gold)',
  },
}

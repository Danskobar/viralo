'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const [email, setEmail] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setEmail(data.user.email || '')
    })
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <a href="/" style={styles.logoRow}>
          <div style={styles.logoMark}>V</div>
          <span style={styles.logoText}>Viralo</span>
        </a>

        <nav style={styles.nav}>
          <div style={styles.navItemActive}>Dashboard</div>
          <div style={styles.navItem}>My Channels</div>
          <div style={styles.navItem}>Create Video</div>
          <div style={styles.navItem}>Script Generator</div>
          <div style={styles.navItem}>Analytics</div>
          <div style={styles.navItem}>Settings</div>
        </nav>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Log out
        </button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <div style={styles.welcome}>Welcome back</div>
            <div style={styles.email}>{email || 'Loading...'}</div>
          </div>
          <div style={styles.planBadge}>Free Plan</div>
        </header>

        <div style={styles.statsGrid}>
          <StatCard label="Videos created" value="0" />
          <StatCard label="Channels connected" value="0" />
          <StatCard label="Total views" value="0" />
          <StatCard label="Credits remaining" value="3" />
        </div>

        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🎬</div>
          <div style={styles.emptyTitle}>No videos yet</div>
          <div style={styles.emptyDesc}>
            Set up your first niche and brand to start generating AI videos automatically.
          </div>
          <button style={styles.ctaBtn}>+ Create your first video</button>
        </div>
      </main>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.statValue}>{value}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    minHeight: '100vh',
  },
  sidebar: {
    width: '220px',
    borderRight: '0.5px solid var(--border-faint)',
    padding: '24px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '0 8px',
  },
  logoMark: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    background: 'var(--gold)',
    color: 'var(--black)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '14px',
  },
  logoText: {
    fontWeight: 700,
    fontSize: '15px',
    color: 'var(--white)',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flex: 1,
  },
  navItem: {
    padding: '9px 12px',
    borderRadius: '8px',
    fontSize: '13px',
    color: 'var(--white-dim)',
    cursor: 'pointer',
  },
  navItemActive: {
    padding: '9px 12px',
    borderRadius: '8px',
    fontSize: '13px',
    color: 'var(--black)',
    background: 'var(--gold)',
    fontWeight: 600,
    cursor: 'pointer',
  },
  logoutBtn: {
    background: 'transparent',
    border: '0.5px solid var(--border-faint)',
    color: 'var(--white-dim)',
    padding: '9px 12px',
    borderRadius: '8px',
    fontSize: '13px',
  },
  main: {
    flex: 1,
    padding: '32px 40px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '32px',
  },
  welcome: {
    fontSize: '12px',
    color: 'var(--white-dim)',
    marginBottom: '4px',
  },
  email: {
    fontSize: '18px',
    fontWeight: 600,
  },
  planBadge: {
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--gold)',
    background: 'rgba(201,168,76,0.1)',
    border: '0.5px solid var(--border)',
    padding: '6px 14px',
    borderRadius: '20px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '12px',
    marginBottom: '32px',
  },
  statCard: {
    background: 'var(--black-2)',
    border: '0.5px solid var(--border-faint)',
    borderRadius: '12px',
    padding: '18px',
  },
  statValue: {
    fontSize: '26px',
    fontWeight: 700,
    color: 'var(--gold)',
  },
  statLabel: {
    fontSize: '12px',
    color: 'var(--white-dim)',
    marginTop: '4px',
  },
  emptyState: {
    background: 'var(--black-2)',
    border: '0.5px dashed var(--border)',
    borderRadius: '14px',
    padding: '60px 24px',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '36px',
    marginBottom: '12px',
  },
  emptyTitle: {
    fontSize: '16px',
    fontWeight: 600,
    marginBottom: '8px',
  },
  emptyDesc: {
    fontSize: '13px',
    color: 'var(--white-dim)',
    marginBottom: '20px',
    maxWidth: '360px',
    marginLeft: 'auto',
    marginRight: 'auto',
    lineHeight: 1.6,
  },
  ctaBtn: {
    background: 'var(--gold)',
    color: 'var(--black)',
    border: 'none',
    padding: '11px 22px',
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '14px',
  },
}

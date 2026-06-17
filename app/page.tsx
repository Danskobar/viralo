export default function Home() {
  return (
    <main style={styles.main}>
      <header style={styles.header}>
        <div style={styles.logoRow}>
          <div style={styles.logoMark}>V</div>
          <span style={styles.logoText}>Viralo</span>
        </div>
        <nav style={styles.nav}>
          <a href="/login" style={styles.navLink}>Log in</a>
          <a href="/signup" style={styles.navBtn}>Get started</a>
        </nav>
      </header>

      <section style={styles.hero}>
        <div style={styles.eyebrow}>AI Growth Operating System</div>
        <h1 style={styles.heroTitle}>
          Not a tool.<br />
          An <span style={styles.gold}>empire</span> in a<br />
          dashboard.
        </h1>
        <p style={styles.heroSub}>
          Viralo creates, edits, posts, and grows faceless content channels
          automatically — across every platform — while you sleep.
        </p>
        <div style={styles.heroBtns}>
          <a href="/signup" style={styles.primaryBtn}>Start building free</a>
          <a href="#features" style={styles.secondaryBtn}>See how it works</a>
        </div>

        <div style={styles.statsRow}>
          <div style={styles.stat}>
            <div style={styles.statNum}>15+</div>
            <div style={styles.statLabel}>World-first features</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statNum}>50</div>
            <div style={styles.statLabel}>Channels at once</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statNum}>5</div>
            <div style={styles.statLabel}>Platforms automated</div>
          </div>
        </div>
      </section>

      <section id="features" style={styles.features}>
        <div style={styles.sectionEyebrow}>World-first features</div>
        <h2 style={styles.sectionTitle}>Nobody has built these. We did.</h2>

        <div style={styles.featGrid}>
          <FeatureCard
            title="Emotion Engine"
            desc="Choose the exact emotion you want — fear, curiosity, motivation. The AI writes, edits, and scores everything to trigger that feeling."
          />
          <FeatureCard
            title="Empire Mode"
            desc="Run up to 50 fully automated channels from one dashboard. One person becomes a media company."
          />
          <FeatureCard
            title="Series Brain"
            desc="Episodic content with full story memory. Characters and plots stay consistent across hundreds of videos."
          />
          <FeatureCard
            title="Trend Oracle"
            desc="AI predicts what goes viral 24-72 hours before it peaks. You post first. Everyone else copies you."
          />
          <FeatureCard
            title="Performance Loop"
            desc="Every video teaches the AI your audience. Your channel gets smarter — and better — every single week."
          />
          <FeatureCard
            title="Revenue Brain"
            desc="Personalized monetization strategy. The AI tells you exactly what to promote and when."
          />
        </div>
      </section>

      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>Your channel runs itself. Finally.</h2>
        <a href="/signup" style={styles.primaryBtn}>Start building free</a>
      </section>

      <footer style={styles.footer}>
        <span>© 2026 Viralo. Built for creators who don&apos;t want to be on camera.</span>
      </footer>
    </main>
  )
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div style={styles.featCard}>
      <div style={styles.featTitle}>{title}</div>
      <div style={styles.featDesc}>{desc}</div>
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '24px 40px',
    borderBottom: '0.5px solid var(--border)',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoMark: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    background: 'var(--gold)',
    color: 'var(--black)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '16px',
  },
  logoText: {
    fontSize: '18px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  navLink: {
    fontSize: '14px',
    color: 'var(--white-dim)',
  },
  navBtn: {
    fontSize: '14px',
    background: 'var(--gold)',
    color: 'var(--black)',
    padding: '8px 18px',
    borderRadius: '8px',
    fontWeight: 600,
  },
  hero: {
    padding: '100px 40px 80px',
    maxWidth: '900px',
    margin: '0 auto',
    textAlign: 'center',
  },
  eyebrow: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--gold)',
    background: 'rgba(201,168,76,0.1)',
    border: '0.5px solid var(--border)',
    padding: '6px 16px',
    borderRadius: '20px',
    marginBottom: '24px',
  },
  heroTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(36px, 6vw, 64px)',
    fontWeight: 700,
    lineHeight: 1.1,
    marginBottom: '24px',
  },
  gold: {
    color: 'var(--gold)',
  },
  heroSub: {
    fontSize: '17px',
    color: 'var(--white-dim)',
    lineHeight: 1.7,
    maxWidth: '560px',
    margin: '0 auto 36px',
  },
  heroBtns: {
    display: 'flex',
    justifyContent: 'center',
    gap: '14px',
    marginBottom: '60px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    background: 'var(--gold)',
    color: 'var(--black)',
    padding: '13px 28px',
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '15px',
    display: 'inline-block',
  },
  secondaryBtn: {
    border: '0.5px solid var(--border)',
    color: 'var(--white)',
    padding: '13px 28px',
    borderRadius: '8px',
    fontWeight: 500,
    fontSize: '15px',
    display: 'inline-block',
  },
  statsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '48px',
    paddingTop: '40px',
    borderTop: '0.5px solid var(--border-faint)',
    flexWrap: 'wrap',
  },
  stat: {
    textAlign: 'center',
  },
  statNum: {
    fontFamily: 'var(--font-display)',
    fontSize: '32px',
    fontWeight: 700,
    color: 'var(--gold)',
  },
  statLabel: {
    fontSize: '12px',
    color: 'var(--white-dim)',
    marginTop: '4px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  features: {
    padding: '80px 40px',
    maxWidth: '1100px',
    margin: '0 auto',
    borderTop: '0.5px solid var(--border-faint)',
  },
  sectionEyebrow: {
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--gold)',
    marginBottom: '12px',
    textAlign: 'center',
  },
  sectionTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(24px, 4vw, 38px)',
    fontWeight: 700,
    textAlign: 'center',
    marginBottom: '48px',
  },
  featGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '16px',
  },
  featCard: {
    background: 'var(--black-2)',
    border: '0.5px solid var(--border-faint)',
    borderRadius: '12px',
    padding: '24px',
  },
  featTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '17px',
    fontWeight: 700,
    marginBottom: '8px',
    color: 'var(--gold)',
  },
  featDesc: {
    fontSize: '13px',
    color: 'var(--white-dim)',
    lineHeight: 1.6,
  },
  cta: {
    textAlign: 'center',
    padding: '80px 40px',
    borderTop: '0.5px solid var(--border-faint)',
  },
  ctaTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(24px, 4vw, 34px)',
    fontWeight: 700,
    marginBottom: '28px',
  },
  footer: {
    textAlign: 'center',
    padding: '32px',
    borderTop: '0.5px solid var(--border-faint)',
    fontSize: '12px',
    color: 'var(--white-dim)',
  },
}

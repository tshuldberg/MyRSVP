import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ padding: '2rem', color: 'var(--text)' }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>MyRSVP</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        Open the RSVP runtime surface.
      </p>
      <Link href="/rsvp" style={{ color: 'var(--accent-rsvp)' }}>
        Go to MyRSVP
      </Link>
    </main>
  );
}

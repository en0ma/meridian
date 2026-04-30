"use client"

import Link from 'next/link';
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';

const cardStyle: React.CSSProperties = {
  background: 'var(--paper-card)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  padding: '1.5rem',
};

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--paper)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem' }}>
        <nav style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '1.75rem 0', borderBottom: '1px solid var(--border)',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '18px', letterSpacing: '-0.02em' }}>
            Meridian<span style={{ color: 'var(--accent)' }}>Chatbot</span>
          </span>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <SignedOut>
              <SignInButton mode="modal">
                <button style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '13px',
                  letterSpacing: '0.04em', textTransform: 'uppercase',
                  background: 'transparent', border: '1px solid var(--border-strong)',
                  padding: '0.65rem 1rem', borderRadius: 'var(--radius)', cursor: 'pointer',
                }}>
                  Sign in
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton showName={true} />
            </SignedIn>
          </div>
        </nav>

        <section style={{ padding: '5rem 0 3rem' }}>
          <div style={{ maxWidth: 900 }}>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(2.4rem, 6vw, 4.8rem)',
              letterSpacing: '-0.05em', lineHeight: 0.95, margin: 0,
            }}>
              Customer support that can use real business tools.
            </h1>
            <p style={{
              fontSize: '1.1rem', color: 'var(--ink-muted)', lineHeight: 1.7,
              marginTop: '1.5rem', maxWidth: 660,
            }}>
              A customer support automation for Meridian Electronics designed to reduce support volume and improve response times by handling common customer inquiries through AI-powered access.
            </p>

            <div style={{ marginTop: '2rem' }}>
              <SignedOut>
                <SignInButton mode="modal">
                  <button style={{
                    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '15px',
                    background: 'var(--accent)', color: '#fff', border: 'none',
                    padding: '0.95rem 1.4rem', borderRadius: 'var(--radius)', cursor: 'pointer',
                  }}>
                    Sign in to use the chatbot
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <Link href="/chat">
                  <button style={{
                    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '15px',
                    background: 'var(--accent)', color: '#fff', border: 'none',
                    padding: '0.95rem 1.4rem', borderRadius: 'var(--radius)', cursor: 'pointer',
                  }}>
                    Open chatbot →
                  </button>
                </Link>
              </SignedIn>
            </div>
          </div>
        </section>

        <section style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem', paddingBottom: '5rem',
        }}>
          {[
            { title: 'Instant Product Availability Checks', desc: 'Customers can quickly ask about inventory and product availability without waiting for a support agent.' },
            { title: 'Order Lookup and Support', desc: 'Customers can retrieve order details and get help with existing purchases directly through chat.'},
            { title: 'Guided Purchase Assistance', desc: 'Customers can receive conversational help selecting products and completing common purchasing workflows.' },
          ].map((item) => (
            <div key={item.title} style={cardStyle}>
              <h3 style={{ marginTop: 0, marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--ink-muted)', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

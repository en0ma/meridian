"use client"

import { useState } from 'react';
import { useAuth, UserButton } from '@clerk/nextjs';
import Link from 'next/link';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const textareaStyle: React.CSSProperties = {
  width: '100%',
  minHeight: '58px',
  maxHeight: '160px',
  fontFamily: 'var(--font-display)',
  fontSize: '15px',
  color: 'var(--ink)',
  background: 'var(--paper-card)',
  border: '1px solid var(--border-strong)',
  borderRadius: 'var(--radius)',
  padding: '0.85rem 1rem',
  outline: 'none',
  resize: 'vertical',
  lineHeight: 1.55,
};

const EXAMPLES = [
  'Do you have any 27 inch monitors in stock?',
  'Can you help me check the status of my last order?',
  'I need a keyboard and printer for a small office setup.',
  'What information do you need to place an order?',
];

export default function ChatPage() {
  const { getToken } = useAuth();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hi — I’m Meridian’s support assistant. I can help with product availability, order history, and order support using Meridian’s live MCP tools when available.',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [requestId, setRequestId] = useState('');
  const [toolsUsed, setToolsUsed] = useState<string[]>([]);

  async function sendMessage(text?: string) {
    const message = (text ?? input).trim();
    if (!message || loading) return;

    const nextMessages: Message[] = [...messages, { role: 'user', content: message }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    setRequestId('');
    setToolsUsed([]);

    try {
      const jwt = await getToken();
      if (!jwt) throw new Error('Authentication required. Please sign in again.');

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify({
          message,
          history: nextMessages.slice(-12),
        }),
      });

      const rid = res.headers.get('X-Request-ID');
      if (rid) setRequestId(rid);

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || `HTTP ${res.status}`);
      }

      setMessages([
        ...nextMessages,
        { role: 'assistant', content: data.response || 'I could not generate a response.' },
      ]);
      setToolsUsed(data.tools_used || []);
      if (data.request_id) setRequestId(data.request_id);
    } catch (err: any) {
      setMessages([
        ...nextMessages,
        { role: 'assistant', content: `Error: ${err.message || 'Something went wrong.'}` },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--paper)' }}>
      <div style={{ maxWidth: '980px', margin: '0 auto', padding: '0 2rem 4rem' }}>
        <nav style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '1.5rem 0', borderBottom: '1px solid var(--border)', marginBottom: '2rem',
        }}>
          <div>
            <Link href="/" style={{
              fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-faint)',
              textDecoration: 'none', letterSpacing: '0.05em',
            }}>← MeridianChatbot</Link>
            <h1 style={{ margin: '0.5rem 0 0', fontSize: '2rem', letterSpacing: '-0.03em' }}>
              Support Chatbot
            </h1>
          </div>
          <UserButton showName={true} />
        </nav>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 260px', gap: '1.5rem', alignItems: 'start' }}>
          <section style={{
            background: 'var(--paper-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '1rem', minHeight: '620px',
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                  background: msg.role === 'user' ? 'var(--ink)' : 'var(--accent-pale)',
                  color: msg.role === 'user' ? '#fff' : 'var(--ink)',
                  border: msg.role === 'user' ? 'none' : '1px solid rgba(212,83,26,0.25)',
                  borderRadius: '16px',
                  padding: '0.85rem 1rem',
                  lineHeight: 1.55,
                  whiteSpace: 'pre-wrap',
                }}>
                  {msg.content}
                </div>
              ))}
              {loading && (
                <div style={{ alignSelf: 'flex-start', color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  Calling agent…
                </div>
              )}
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask about products, availability, orders, or support workflows…"
                style={textareaStyle}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>
                  {requestId ? `Request ${requestId}` : 'Protected by Clerk • Powered by MCP'}
                </div>
                <button
                  disabled={loading || !input.trim()}
                  onClick={() => sendMessage()}
                  style={{
                    fontFamily: 'var(--font-display)', fontWeight: 800,
                    background: loading || !input.trim() ? 'var(--border-strong)' : 'var(--accent)',
                    color: '#fff', border: 'none', padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--radius)', cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                  }}
                >
                  Send
                </button>
              </div>
            </div>
          </section>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: 'var(--paper-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1rem' }}>
              <h3 style={{ marginTop: 0 }}>Try a scenario</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {EXAMPLES.map((ex) => (
                  <button key={ex} onClick={() => sendMessage(ex)} disabled={loading} style={{
                    textAlign: 'left', background: 'transparent', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)', padding: '0.7rem', cursor: 'pointer', color: 'var(--ink)',
                  }}>
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

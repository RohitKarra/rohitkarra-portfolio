'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';
import { Footer } from '@/components/Footer';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, message, company: honeypot }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message. Please email directly.');
        return;
      }
      setStatus('sent');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. You can email directly at ' + SITE_CONFIG.email);
    }
  };

  return (
    <>
      <section style={{ padding: '68px 0 48px' }}>
        <div className="container">
          <div style={{ maxWidth: 640, marginBottom: 44 }}>
            <div className="section-index font-mono">CONTACT</div>
            <h1 className="hero-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.6rem)' }}>
              Get in touch.
            </h1>
            <p className="hero-subtitle" style={{ marginBottom: 0 }}>
              Open to Senior and Staff DevOps, SRE, and Cloud Platform Engineering roles,
              infrastructure architecture discussions, and open-source collaboration.
            </p>
          </div>

          <div className="contact-layout">
            <div>
              <div
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginBottom: 16,
                }}
              >
                <span className="status-dot" aria-hidden="true" />
                DIRECT CHANNELS
              </div>

              <div className="row-list">
                <button type="button" onClick={copyEmail} className="channel-row">
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      EMAIL
                    </div>
                    <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginTop: 2 }}>
                      {SITE_CONFIG.email}
                    </div>
                  </div>
                  <span className="font-mono" style={{ fontSize: '0.74rem', color: copied ? 'var(--accent)' : 'var(--text-muted)' }}>
                    {copied ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Check size={13} /> Copied
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Copy size={13} /> Copy
                      </span>
                    )}
                  </span>
                </button>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      LINKEDIN
                    </div>
                    <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginTop: 2 }}>
                      Rohith Reddy Karra
                    </div>
                  </div>
                  <ArrowUpRight size={15} color="var(--text-muted)" />
                </a>

                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      GITHUB
                    </div>
                    <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginTop: 2 }}>
                      github.com/RohitKarra
                    </div>
                  </div>
                  <ArrowUpRight size={15} color="var(--text-muted)" />
                </a>
              </div>
            </div>

            <div className="surface-panel" style={{ padding: 24 }}>
              {status === 'sent' ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <CheckCircle2 size={18} color="var(--accent)" />
                    <strong style={{ fontSize: '1rem' }}>Message sent</strong>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 18 }}>
                    Thanks for reaching out—I&apos;ll get back to you shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setStatus('idle')}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <label
                      htmlFor="email"
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.73rem',
                        color: 'var(--text-muted)',
                        marginBottom: 6,
                      }}
                    >
                      EMAIL
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      maxLength={256}
                      placeholder="you@company.com"
                      className="field-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <label
                      htmlFor="message"
                      className="font-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.73rem',
                        color: 'var(--text-muted)',
                        marginBottom: 6,
                      }}
                    >
                      MESSAGE
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      maxLength={4096}
                      placeholder="Share details on the role, platform challenge, or project..."
                      className="field-input"
                      style={{ resize: 'vertical' }}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {status === 'error' && feedback && (
                    <p
                      role="alert"
                      style={{ color: 'var(--danger)', fontSize: '0.84rem', marginBottom: 14 }}
                    >
                      {feedback}
                    </p>
                  )}

                  <button type="submit" className="btn-solid" disabled={status === 'sending'}>
                    <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

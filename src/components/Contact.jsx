import { useState } from 'react';
import { Check, Copy, Loader2, Phone, Send } from 'lucide-react';
import TiltCard from './TiltCard.jsx';
import MagneticButton from './MagneticButton.jsx';
import { PROFILE } from '../data/portfolio.js';

const INITIAL_FORM = {
  Name: '',
  Email: '',
  Subject: '',
  Message: '',
};

export default function Contact({ onToast }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopied(true);
      onToast?.(`Phone copied: ${PROFILE.phone}`, 'success');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onToast?.('Copy failed — use the phone link directly', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      const formData = new FormData();
      formData.append('access_key', PROFILE.web3formsKey);
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));

      const res = await fetch(PROFILE.web3formsAction, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setFeedback("Thanks for reaching out — I'll reply soon!");
        onToast?.('Message delivered successfully!', 'success');
        setForm(INITIAL_FORM);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      setStatus('error');
      setFeedback(`Could not send right now. Please try again or call ${PROFILE.phone}.`);
      onToast?.('Failed to send message', 'error');
    } finally {
      window.setTimeout(() => setStatus('idle'), 3200);
    }
  };

  const buttonLabel =
    status === 'sending'
      ? 'Sending...'
      : status === 'success'
        ? 'Message Sent ✓'
        : status === 'error'
          ? 'Try Again'
          : 'Send Message';

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-shell">
          <div className="section-label gs-reveal">Contact</div>

          <div className="contact-phone-row gs-reveal">
            <a href={PROFILE.phoneHref} className="phone-chip" data-cursor="Call">
              <Phone size={14} />
              <span>{PROFILE.phone}</span>
            </a>
            <button
              type="button"
              className="phone-chip"
              aria-label="Copy phone number"
              data-cursor="Copy"
              onClick={handleCopyPhone}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy number'}</span>
            </button>
          </div>

          <div className="contact-big gs-reveal">
            Let&apos;s <span>Work</span>
            <br />
            Together
          </div>

          <p className="contact-sub gs-reveal">
            I&apos;m currently open to full stack developer roles. If you have an
            opportunity or just want to say hi, my inbox is open.
          </p>

          <TiltCard className="contact-form-card gs-reveal" maxTilt={3}>
            <form action={PROFILE.web3formsAction} method="POST" onSubmit={handleSubmit}>
              <input type="hidden" name="access_key" value={PROFILE.web3formsKey} />

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="nameInput">Name</label>
                  <input
                    id="nameInput"
                    type="text"
                    name="Name"
                    placeholder="Your name"
                    value={form.Name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="emailInput">Email</label>
                  <input
                    id="emailInput"
                    type="email"
                    name="Email"
                    placeholder="your@email.com"
                    value={form.Email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="subjectInput">Subject</label>
                <input
                  id="subjectInput"
                  type="text"
                  name="Subject"
                  placeholder="Job opportunity / Collaboration / Hello"
                  value={form.Subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="messageInput">Message</label>
                <textarea
                  id="messageInput"
                  rows={5}
                  name="Message"
                  placeholder="Tell me about your project or opportunity..."
                  value={form.Message}
                  onChange={handleChange}
                  required
                />
              </div>

              <MagneticButton
                as="button"
                type="submit"
                strength={0.18}
                disabled={status === 'sending'}
                className={`form-submit ${status === 'success' ? 'is-success' : ''}`}
                data-cursor="Send"
              >
                <span>{buttonLabel}</span>
                {status === 'sending' ? (
                  <Loader2 size={16} className="spin-icon" />
                ) : (
                  <Send size={16} />
                )}
              </MagneticButton>

              <div
                className={`form-feedback ${status === 'error' ? 'is-error' : ''}`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </div>
            </form>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

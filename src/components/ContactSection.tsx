import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { SplitRevealHeading } from './SplitRevealHeading';
import { WordRevealText } from './WordRevealText';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'error';

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState('');

  // Sync :user-invalid with aria-invalid + aria-describedby per modern-web-guidance
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncField = (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;

      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : !el.validity.valid && Boolean(dirtyState.get(el)?.blurred);

      if (!supportsUserInvalid) {
        el.classList.toggle('user-invalid-fallback', invalid);
      }

      if (invalid) {
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        if (announce) {
          const errNode = el.dataset.error ? document.getElementById(el.dataset.error) : null;
          if (errNode?.textContent) setLiveStatus(errNode.textContent.trim());
        }
      } else {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
      }
    };

    form.querySelectorAll('input, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        const st = dirtyState.get(target) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(target, st);
      }
      syncField(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        const st = dirtyState.get(target) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(target, st);
      }
      syncField(target, false);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        dirtyState.set(target, { interacted: true, blurred: true });
      }
      syncField(target, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.contact.email);
      setCopiedEmail(true);
      setLiveStatus('Email address copied to clipboard.');
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setLiveStatus('Copy failed. Please use the email link directly.');
    }
  };

  const buildMailtoHref = (
    senderName: string,
    senderEmail: string,
    msgSubject: string,
    msgBody: string
  ) => {
    const encodedSubject = encodeURIComponent(
      msgSubject || `Portfolio Inquiry from ${senderName}`
    );
    const encodedBody = encodeURIComponent(
      `Name: ${senderName}\nReply-To: ${senderEmail}\n\n${msgBody}`
    );
    return `mailto:${RESUME_DATA.contact.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const configuredAccessKey = (
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    RESUME_DATA.contact.web3formsAccessKey ||
    ''
  ).trim();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim() || `Portfolio Inquiry from ${cleanName}`;
    const cleanMessage = message.trim();

    if (!configuredAccessKey) {
      setSubmitState('error');
      setSubmitFeedback(
        'Web3Forms Access Key is not configured yet. Generate a free key at https://web3forms.com/ and set VITE_WEB3FORMS_ACCESS_KEY in .env (or web3formsAccessKey in src/data/resume.ts). Meanwhile, you can send directly using your email app or copy the draft below.'
      );
      setFallbackMailto(buildMailtoHref(cleanName, cleanEmail, cleanSubject, cleanMessage));
      setLiveStatus('Web3Forms key not configured yet. Backup email options shown.');
      return;
    }

    setSubmitState('submitting');
    setSubmitFeedback('');
    setFallbackMailto(null);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: configuredAccessKey,
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          from_name: `${RESUME_DATA.identity.fullName} Portfolio`,
          replyto: cleanEmail,
          ...(botcheck ? { botcheck: true } : {}),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !payload?.success) {
        throw new Error(
          payload?.message || `Web3Forms responded with status ${response.status}.`
        );
      }

      setSubmitState('sent');
      setSubmitFeedback(
        `Message delivered directly to ${RESUME_DATA.contact.email} via Web3Forms.`
      );
      setLiveStatus(`Message sent to ${RESUME_DATA.contact.email}.`);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setBotcheck(false);
      form.reset();
    } catch (err) {
      const reason =
        err instanceof Error && err.message
          ? err.message
          : 'Could not reach Web3Forms API.';
      setSubmitState('error');
      setSubmitFeedback(
        `Web3Forms delivery failed (${reason}). You can still send via your email app or copy the message below.`
      );
      setFallbackMailto(buildMailtoHref(cleanName, cleanEmail, cleanSubject, cleanMessage));
      setLiveStatus('Web3Forms delivery failed. Backup email options shown.');
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${RESUME_DATA.contact.email}\nSubject: ${
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    }\nFrom: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setLiveStatus('Message draft copied to clipboard.');
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setLiveStatus('Unable to copy draft automatically.');
    }
  };

  const { contact } = RESUME_DATA;

  return (
    <section id="contact" tabIndex={-1} className="section">
      <div className="container">
        <div className="section-header">
          <SplitRevealHeading
            as="h2"
            text={contact.heading}
            className="section-title"
            staggerMs={26}
          />
          <WordRevealText
            text={contact.subtitle}
            className="section-lead"
            staggerMs={36}
          />
        </div>

        <div className="contact-grid">
          <div className="contact-channels reveal-item">
            <a href={`mailto:${contact.email}`} className="contact-channel-card">
              <div>
                <div className="contact-channel-label">Email</div>
                <div className="contact-channel-value">{contact.email}</div>
              </div>
              <Mail size={18} color="#60a5fa" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="contact-channel-card"
              style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}
            >
              <div>
                <div className="contact-channel-label">Quick Action</div>
                <div className="contact-channel-value">
                  {copiedEmail ? 'Email Copied to Clipboard' : 'Copy Email Address'}
                </div>
              </div>
              {copiedEmail ? (
                <Check size={18} color="#4ade80" aria-hidden="true" />
              ) : (
                <Copy size={18} color="#94a3b8" aria-hidden="true" />
              )}
            </button>

            <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="contact-channel-card">
              <div>
                <div className="contact-channel-label">Phone</div>
                <div className="contact-channel-value">{contact.phone}</div>
              </div>
              <Phone size={18} color="#60a5fa" aria-hidden="true" />
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-card"
            >
              <div>
                <div className="contact-channel-label">LinkedIn</div>
                <div className="contact-channel-value">{contact.linkedinDisplay}</div>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <Linkedin size={18} color="#60a5fa" aria-hidden="true" />
                <ArrowUpRight size={14} color="#94a3b8" aria-hidden="true" />
              </span>
            </a>

            {contact.githubUrl && (
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <div>
                  <div className="contact-channel-label">GitHub</div>
                  <div className="contact-channel-value">{contact.githubPlaceholderLabel}</div>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Github size={18} color="#60a5fa" aria-hidden="true" />
                  <ArrowUpRight size={14} color="#94a3b8" aria-hidden="true" />
                </span>
              </a>
            )}
          </div>

          <div className="contact-form-panel glass-panel reveal-item">
            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-heading"
            >
              <h3
                id="contact-form-heading"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}
              >
                Send a Direct Message
              </h3>

              {/* Web3Forms honeypot spam-protection field */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                aria-hidden="true"
                className="visually-hidden"
              />

              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="field-input"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-error="contact-name-error"
                />
                <div id="contact-name-error" className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Please enter your name (at least 2 characters).</span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="field-input"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-error="contact-email-error"
                />
                <div id="contact-email-error" className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Please enter a valid email address.</span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="field-input"
                  maxLength={140}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="field-textarea"
                  required
                  minLength={10}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  data-error="contact-message-error"
                />
                <div id="contact-message-error" className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Please write a message of at least 10 characters.</span>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={submitState === 'submitting'}
              >
                <Send size={16} aria-hidden="true" />
                <span>{submitState === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
              </button>

              {submitState === 'sent' && (
                <div
                  className="form-status-banner"
                  role="status"
                  style={{
                    borderColor: 'rgba(74, 222, 128, 0.45)',
                    background: 'rgba(34, 197, 94, 0.12)',
                  }}
                >
                  <p>
                    <strong>Message Sent!</strong> {submitFeedback}
                  </p>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  className="form-status-banner"
                  role="status"
                  style={{
                    borderColor: 'rgba(248, 113, 113, 0.45)',
                    background: 'rgba(248, 113, 113, 0.1)',
                  }}
                >
                  <p>
                    <strong>Action Needed:</strong> {submitFeedback}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    {fallbackMailto && (
                      <a href={fallbackMailto} className="btn-primary">
                        <Mail size={15} aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                    )}
                    <button type="button" className="btn-secondary" onClick={handleCopyDraft}>
                      {copiedDraft ? (
                        <Check size={15} aria-hidden="true" />
                      ) : (
                        <Copy size={15} aria-hidden="true" />
                      )}
                      <span>{copiedDraft ? 'Draft Copied' : 'Copy Message'}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <div className="visually-hidden" aria-live="polite">
        {liveStatus}
      </div>
    </section>
  );
}

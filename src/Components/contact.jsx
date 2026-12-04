import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const ERROR_MESSAGES = {
  name: 'Please enter your name (at least 2 characters).',
  email: 'Enter an email address in the format you@example.com.',
  subject: 'Please enter a short subject (at least 3 characters).',
  message: 'Please include a message of at least 10 characters.',
};

function linkErrorInDescribedBy(el, shown) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const formRef = useRef(null);
  const announceTimerRef = useRef(null);
  const announcedFieldRef = useRef(null);
  const dirtyMapRef = useRef(new WeakMap());

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const controls = form.querySelectorAll('input, textarea');
    controls.forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const announceFieldError = (el) => {
    const errorEl = document.getElementById(el.dataset.error || '');
    if (!errorEl) return;
    const labelText = el.labels?.[0]?.textContent?.trim() || el.name;
    const msg = errorEl.dataset.spoken || ERROR_MESSAGES[el.name] || 'Invalid input.';

    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setLiveAnnouncement('');
    announcedFieldRef.current = el;
    announceTimerRef.current = setTimeout(() => {
      setLiveAnnouncement(`${labelText}: ${msg}`);
    }, 450);
  };

  const syncControlValidation = (el, { shouldAnnounce = false, forceFallback = false } = {}) => {
    if (!el || !el.matches?.('input, textarea')) return;

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    let isInvalid;

    if (supportsUserInvalid && !forceFallback) {
      isInvalid = el.matches(':user-invalid');
    } else {
      const state = dirtyMapRef.current.get(el);
      const interacted = Boolean(state?.hasBlurred || forceFallback);
      isInvalid = interacted && !el.validity.valid;
      if (interacted) {
        el.classList.toggle('user-invalid-fallback', !el.validity.valid);
        el.classList.toggle('user-valid-fallback', el.validity.valid);
      }
    }

    if (isInvalid) {
      el.setAttribute('aria-invalid', 'true');
      linkErrorInDescribedBy(el, true);
      if (shouldAnnounce) announceFieldError(el);
    } else {
      el.setAttribute('aria-invalid', 'false');
      linkErrorInDescribedBy(el, false);
      if (announcedFieldRef.current === el) {
        if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
        setLiveAnnouncement('');
      }
    }
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmittedNotice(false);

    const state = dirtyMapRef.current.get(event.target) || {
      hasInteracted: false,
      hasBlurred: false,
    };
    state.hasInteracted = true;
    dirtyMapRef.current.set(event.target, state);

    if (event.target.getAttribute('aria-invalid') === 'true' || state.hasBlurred) {
      syncControlValidation(event.target, { shouldAnnounce: false });
    }
  };

  const handleFieldBlur = (event) => {
    const el = event.target;
    const state = dirtyMapRef.current.get(el) || {
      hasInteracted: false,
      hasBlurred: false,
    };
    state.hasBlurred = true;
    dirtyMapRef.current.set(el, state);

    if (state.hasInteracted) {
      syncControlValidation(el, { shouldAnnounce: true });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const controls = [...form.querySelectorAll('input, textarea')];
    let firstInvalid = null;

    for (const el of controls) {
      const state = dirtyMapRef.current.get(el) || {
        hasInteracted: true,
        hasBlurred: true,
      };
      state.hasInteracted = true;
      state.hasBlurred = true;
      dirtyMapRef.current.set(el, state);

      if (!el.validity.valid) {
        if (!firstInvalid) firstInvalid = el;
        syncControlValidation(el, { shouldAnnounce: false, forceFallback: true });
      } else {
        syncControlValidation(el, { shouldAnnounce: false, forceFallback: true });
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      announceFieldError(firstInvalid);
      return;
    }

    const mailSubject = encodeURIComponent(formData.subject.trim());
    const mailBody = encodeURIComponent(
      `Hi Vinay,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    setSubmittedNotice(true);
    setLiveAnnouncement('Form validated. Opening your email client with your drafted message.');
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmittedNotice(false);
    setLiveAnnouncement('');
    const form = formRef.current;
    if (!form) return;
    form.querySelectorAll('input, textarea').forEach((el) => {
      dirtyMapRef.current.delete(el);
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkErrorInDescribedBy(el, false);
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setLiveAnnouncement('Email address copied to clipboard.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="section reveal-on-scroll">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Let&apos;s build something together</h2>
        </div>

        <div className="contact-grid">
          <div className="card contact-info-card">
            <h3>Direct Channels</h3>
            <p>
              I&apos;m open to full-stack internships, junior developer opportunities, and
              interesting collaborative projects. Reach out directly via email or connect on my
              developer profiles.
            </p>

            <div className="email-box">
              <div className="email-box-text">
                <span className="email-label">Email</span>
                <a href={`mailto:${PROFILE.email}`} className="email-value">
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="contact-links-list">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="contact-link-item"
              >
                <PhoneIcon size={20} />
                <div>
                  <strong>Phone</strong>
                  <span>{PROFILE.phone}</span>
                </div>
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-link-item"
              >
                <LinkedInIcon size={20} />
                <div>
                  <strong>LinkedIn</strong>
                  <span>vinay-panchal-82020a339</span>
                </div>
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="contact-link-item"
              >
                <GitHubIcon size={20} />
                <div>
                  <strong>GitHub</strong>
                  <span>github.com/Vinayp10</span>
                </div>
              </a>

              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="contact-link-item"
              >
                <LeetCodeIcon size={20} />
                <div>
                  <strong>LeetCode</strong>
                  <span>leetcode.com/u/Vinaypanchal</span>
                </div>
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            className="card contact-form"
            onSubmit={handleSubmit}
            onReset={handleReset}
            noValidate
          >
            <h3>Send a Message</h3>
            <p className="form-intro">
              Fill out the form below to draft an email directly to{' '}
              <span className="mono-inline">{PROFILE.email}</span>.
            </p>

            <div className="field">
              <label htmlFor="contact-name">Your Name</label>
              <span id="name-hint" className="field-hint">
                Minimum 2 characters
              </span>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                placeholder="e.g. Aarav Patel"
                aria-describedby="name-hint"
                data-error="name-error"
                value={formData.name}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
              <div
                id="name-error"
                className="error-msg"
                data-spoken={ERROR_MESSAGES.name}
              >
                <span role="img" aria-label="Error">
                  ⚠
                </span>{' '}
                {ERROR_MESSAGES.name}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email Address</label>
              <span id="email-hint" className="field-hint">
                Format: you@example.com
              </span>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                aria-describedby="email-hint"
                data-error="email-error"
                value={formData.email}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
              <div
                id="email-error"
                className="error-msg"
                data-spoken={ERROR_MESSAGES.email}
              >
                <span role="img" aria-label="Error">
                  ⚠
                </span>{' '}
                {ERROR_MESSAGES.email}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <span id="subject-hint" className="field-hint">
                e.g. Internship opportunity or project inquiry
              </span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                placeholder="Let's collaborate"
                aria-describedby="subject-hint"
                data-error="subject-error"
                value={formData.subject}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
              <div
                id="subject-error"
                className="error-msg"
                data-spoken={ERROR_MESSAGES.subject}
              >
                <span role="img" aria-label="Error">
                  ⚠
                </span>{' '}
                {ERROR_MESSAGES.subject}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <span id="message-hint" className="field-hint">
                Minimum 10 characters
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                placeholder="Tell me about the role, timeline, or project idea..."
                aria-describedby="message-hint"
                data-error="message-error"
                value={formData.message}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
              <div
                id="message-error"
                className="error-msg"
                data-spoken={ERROR_MESSAGES.message}
              >
                <span role="img" aria-label="Error">
                  ⚠
                </span>{' '}
                {ERROR_MESSAGES.message}
              </div>
            </div>

            {submittedNotice && (
              <div className="form-success-banner" role="status">
                <CheckIcon size={17} />
                <span>
                  Draft ready! Your default email client should open addressed to {PROFILE.email}.
                </span>
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <MailIcon size={17} />
                <span>Send Message</span>
              </button>
              <button type="reset" className="btn btn-secondary">
                Clear
              </button>
            </div>
          </form>
        </div>

        <div aria-live="polite" className="visually-hidden">
          {liveAnnouncement}
        </div>
      </div>
    </section>
  );
}

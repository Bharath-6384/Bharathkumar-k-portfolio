import React, { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { DirectionalReveal } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Recruiter / Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${messageText.trim()}`
    );

    window.location.href = `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
    setFormFeedback(
      `Opening your default mail client to message ${PROFILE_DATA.email}.`
    );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <DirectionalReveal direction="left">
            <div className="section-kicker">
              <Mail size={14} aria-hidden="true" />
              <span>06 // CONTACT</span>
            </div>
            <h2 className="section-title">Connect &amp; Collaborate</h2>
          </DirectionalReveal>
          <DirectionalReveal direction="right" delay={0.1}>
            <p className="section-subtitle">
              Available for Full Stack Developer opportunities and technical discussions.
            </p>
          </DirectionalReveal>
        </div>

        <div className="contact-grid">
          <DirectionalReveal direction="left" delay={0.12} className="contact-info-panel">
            <div>
              <h3 className="contact-heading">Direct Communication Channels</h3>
              <p className="contact-sub">
                Reach out directly via email, phone, GitHub, or LinkedIn.
              </p>
            </div>

            <div className="contact-channels">
              <div className="contact-channel-card">
                <div className="contact-channel-left">
                  <div className="contact-channel-icon">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="contact-channel-label">Email</div>
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="contact-channel-val"
                    >
                      {PROFILE_DATA.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-channel-card">
                <div className="contact-channel-left">
                  <div className="contact-channel-icon">
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="contact-channel-label">Phone</div>
                    <a
                      href={`tel:${PROFILE_DATA.phone.replace(/[^+\d]/g, '')}`}
                      className="contact-channel-val"
                    >
                      {PROFILE_DATA.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-channel-card">
                <div className="contact-channel-left">
                  <div className="contact-channel-icon">
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="contact-channel-label">Location</div>
                    <div className="contact-channel-val">{PROFILE_DATA.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-social-row">
              <a
                href={PROFILE_DATA.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={PROFILE_DATA.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </DirectionalReveal>

          <DirectionalReveal direction="right" delay={0.18} className="contact-form-panel">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share role details, project scope, or interview availability..."
                  className="form-textarea"
                />
              </div>

              {formFeedback && (
                <div className="form-status-msg" role="status">
                  {formFeedback}
                </div>
              )}

              <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                <Send size={17} aria-hidden="true" />
                <span>Send Message via Email</span>
              </button>
            </form>
          </DirectionalReveal>
        </div>
      </div>
    </section>
  );
};

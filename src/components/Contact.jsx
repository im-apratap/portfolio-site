import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { EMAILJS_CONFIG } from '../config/emailjs.config';
import { BlueprintDivider } from '../ui/Blueprint';
import './Contact.css';

const QA_ITEMS = [
  {
    q: 'Where is your primary research lab?',
    a: 'My primary base is IIT (BHU), Varanasi (Dec 2025 – Present), working on prompt injection, semantic jailbreak audits, and FinReflectKG poisoning. I also intern at IIT Patna on multi-turn jailbreak defenses.',
  },
  {
    q: 'What are you currently studying?',
    a: 'B.Tech in Electrical and Electronics Engineering at Nalanda College of Engineering, Chandi, Bihar (2024–2028 expected, CPI 7.8/10).',
  },
  {
    q: 'Are you open to opportunities?',
    a: 'Yes — open to LLM safety & AI security research internships, collaborations, and backend/full-stack software engineering roles (remote-friendly).',
  },
  {
    q: 'How can I reach you directly?',
    a: 'Email imaadityapratap@gmail.com or call +91-8210573553. You can also send a message right here using the form.',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (submitStatus.type) setSubmitStatus({ type: null, message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    if (!EMAILJS_CONFIG.PUBLIC_KEY || !EMAILJS_CONFIG.SERVICE_ID || !EMAILJS_CONFIG.TEMPLATE_ID) {
      setSubmitStatus({
        type: 'error',
        message: 'Email service not configured. Please email imaadityapratap@gmail.com directly.',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
      await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: EMAILJS_CONFIG.TO_EMAIL,
        reply_to: formData.email,
      });
      setSubmitStatus({
        type: 'success',
        message: 'Message sent — I will get back to you soon.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please email imaadityapratap@gmail.com directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className="bp-contact">
        {/* "Built in the open" style horizontal CTA banner */}
        <div className="bp-open-band">
          <div>
            <h2>Built in the open</h2>
            <p>
              Research artifacts on arXiv and ACM DL, production code on GitHub. Always
              happy to talk AI safety, backend architecture, or collaborations.
            </p>
          </div>
          <div className="bp-open-actions">
            <a
              href="https://github.com/im-apratap"
              target="_blank"
              rel="noopener noreferrer"
              className="bp-btn sm primary"
            >
              View on GitHub
            </a>
            <a href="mailto:imaadityapratap@gmail.com" className="bp-btn sm secondary">
              Email Me
            </a>
          </div>
        </div>

        <BlueprintDivider />

        {/* "Questions" style Q&A + Contact Form split */}
        <div className="bp-qa-section">
          <div className="bp-qa-col">
            <h2>Questions</h2>
            <div className="bp-qa-list">
              {QA_ITEMS.map((item) => (
                <div key={item.q} className="bp-qa-item">
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>

            <div className="bp-contact-meta">
              <a href="mailto:imaadityapratap@gmail.com">imaadityapratap@gmail.com</a>
              <span aria-hidden="true">·</span>
              <a href="tel:+918210573553" className="tnum">
                +91-8210573553
              </a>
            </div>
          </div>

          <form className="bp-form" onSubmit={handleSubmit}>
            <p className="bp-form-kicker">// Send a message</p>
            <div className="bp-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>
            <div className="bp-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>
            <div className="bp-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the research, role, or project..."
              />
            </div>
            <button type="submit" className="bp-btn sm primary" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </button>
            {submitStatus.type ? (
              <p className={`bp-form-status ${submitStatus.type}`} role="status">
                {submitStatus.type === 'success' ? '✓' : '✗'} {submitStatus.message}
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <BlueprintDivider />

      <footer className="bp-footer">
        <div className="bp-footer-top">
          <div className="bp-footer-brand">
            <div className="bp-brand">
              <img src="/hallows_logo.svg" alt="" width="24" height="24" />
              <span>AADITYA PRATAP</span>
            </div>
            <p>
              AI &amp; LLM security research intern at IIT (BHU), Varanasi and IIT Patna.
              B.Tech EEE at NCE Chandi (2024–2028).
            </p>
          </div>

          <div className="bp-footer-links">
            <div>
              <p className="bp-footer-heading">Site</p>
              <a href="#home">Home</a>
              <a href="#research">Research</a>
              <a href="#skills">Skills</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <p className="bp-footer-heading">Links</p>
              <a href="https://github.com/im-apratap" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/imaadityapratap/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://x.com/im_apratap" target="_blank" rel="noopener noreferrer">
                X / Twitter
              </a>
              <a href="https://arxiv.org/abs/2602.22242" target="_blank" rel="noopener noreferrer">
                arXiv:2602.22242
              </a>
              <a href="https://arxiv.org/abs/2608.21895" target="_blank" rel="noopener noreferrer">
                arXiv:2608.21895
              </a>
            </div>
          </div>
        </div>

        <div className="bp-footer-bottom">
          <span>© {new Date().getFullYear()} Aaditya Pratap · IIT (BHU) · IIT Patna</span>
          <div className="bp-footer-socials">
            <a href="https://github.com/im-apratap" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={16} />
            </a>
            <a href="https://www.linkedin.com/in/imaadityapratap/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={16} />
            </a>
            <a href="https://x.com/im_apratap" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter size={16} />
            </a>
            <a href="https://www.instagram.com/im_apratap" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram size={16} />
            </a>
            <a href="mailto:imaadityapratap@gmail.com" aria-label="Email">
              <FaEnvelope size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Contact;

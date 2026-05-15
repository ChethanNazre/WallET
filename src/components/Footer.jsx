import '../styles/Sections.css';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <div className="footer__logo">Wallet</div>
          <div className="footer__links">
            <a className="footer__copyright">© Wallet 2022</a>
            <a href="#privacy">Privacy policy</a>
            <a href="#cookies">Cookies policy</a>
            <a href="#terms">Terms of use</a>
          </div>
        </div>

        <div className="footer__newsletter">
          <p>Updates right to your Inbox</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email Address"
              className="newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-send">
              {submitted ? '✓ Sent' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
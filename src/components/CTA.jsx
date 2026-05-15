import '../styles/Sections.css';

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-section__inner">
        {/* Left side */}
        <div>
          <h2 className="cta-section__title">Questions?<br />Let's talk</h2>
          <p className="cta-section__subtitle">
            Contact us through our 24/7 live chat. We're always happy to help!
          </p>
          <button className="btn-yellow">Get started</button>
        </div>

        {/* Right side – wallet visual */}
        <div className="cta-visual">
          <div className="wallet-card-visual">
            <div className="wallet-card-visual__header">
              <span className="wallet-card-visual__label">W.</span>
              <span className="wallet-card-visual__label">W.</span>
            </div>
            <span style={{ color: '#999', fontSize: 12 }}>Primary Card</span>
          </div>

          {/* Decorative stickers */}
          <div className="wallet-card-visual__stickers">
            <div className="sticker sticker-1">🎀</div>
            <div className="sticker sticker-2" style={{ background: 'var(--accent-purple)' }}>◯</div>
            <div className="sticker sticker-3" style={{ background: '#d0d0d0' }}>⏱️</div>
            <div className="sticker sticker-4">✨</div>
          </div>
        </div>
      </div>
    </section>
  );
}
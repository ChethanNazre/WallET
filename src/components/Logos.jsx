import '../styles/Sections.css';

/* SVG logo components */
const AccentureLogo = () => (
  <span className="logo-item">
    <svg width="22" height="22" viewBox="0 0 100 100" fill="currentColor">
      <polygon points="50,10 90,90 10,90" />
    </svg>
    accenture
  </span>
);

const AppleLogo = () => (
  <span className="logo-item">
    <svg width="20" height="24" viewBox="0 0 814 1000" fill="currentColor">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105.5-57.8-155.5-127c-58-81.4-106.7-209.8-106.7-335.2 0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
    </svg>
  </span>
);

const MicrosoftLogo = () => (
  <span className="logo-item">
    <svg width="20" height="20" viewBox="0 0 23 23" fill="currentColor">
      <rect x="1" y="1" width="10" height="10" />
      <rect x="12" y="1" width="10" height="10" />
      <rect x="1" y="12" width="10" height="10" />
      <rect x="12" y="12" width="10" height="10" />
    </svg>
    Microsoft
  </span>
);

const GoogleLogo = () => (
  <span className="logo-item" style={{ fontWeight: 400, letterSpacing: -0.3 }}>
    <svg width="22" height="22" viewBox="0 0 488 512" fill="none">
      <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" fill="currentColor"/>
    </svg>
    Google
  </span>
);

const BearingPointLogo = () => (
  <span className="logo-item">
    BearingPoint
    <span style={{ fontSize: 10, verticalAlign: 'super' }}>®</span>
  </span>
);

export default function Logos() {
  return (
    <section className="logos">
      <div className="logos__inner">
        <AccentureLogo />
        <AppleLogo />
        <MicrosoftLogo />
        <GoogleLogo />
        <BearingPointLogo />
      </div>
    </section>
  );
}
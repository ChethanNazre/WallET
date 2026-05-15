import '../styles/Sections.css';

// SVG Icons for features
const CustomizableCardIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
    <rect x="6" y="8" width="32" height="28" rx="6" fill="#4BAEF5" opacity="0.8"/>
    <rect x="16" y="10" width="6" height="4" rx="1.5" fill="#ffffff"/>
    <rect x="26" y="10" width="6" height="4" rx="1.5" fill="#ffffff"/>
    <path d="M8 42L52 42C54.2091 42 56 43.7909 56 46V58C56 60.2091 54.2091 62 52 62H8C5.79086 62 4 60.2091 4 58V46C4 43.7909 5.79086 42 8 42Z" fill="#20C997"/>
  </svg>
);

const NoPaymentFeeIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="28" fill="#D4B5F0"/>
    <text x="32" y="40" textAnchor="middle" fontSize="32" fontWeight="bold" fill="#ffffff">$</text>
  </svg>
);

const AllInOneIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
    <rect x="8" y="8" width="40" height="28" rx="8" fill="#FFDB5C"/>
    <path d="M48 20L56 24L48 28" fill="#20C997"/>
    <rect x="12" y="42" width="28" height="16" rx="4" fill="#FF6B6B"/>
  </svg>
);

export default function Features() {
  const features = [
    {
      icon: <CustomizableCardIcon />,
      title: 'Customizable card',
      desc: 'Custom your own card for your exact incomes and expenses needs.',
    },
    {
      icon: <NoPaymentFeeIcon />,
      title: 'No payment fee',
      desc: 'Transfer your payment all over the world with no payment fee.',
    },
    {
      icon: <AllInOneIcon />,
      title: 'All in one place',
      desc: 'The right place to keep your credit and debit cards, boarding passes & more.',
    },
  ];

  return (
    <section className="features">
      <div className="features__inner">
        <div className="features__grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
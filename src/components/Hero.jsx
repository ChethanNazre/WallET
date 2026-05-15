import '../styles/Hero.css';
import DonutChart from './DonutChart';
import SpendingChart from './SpendingChart';
import WeeklyChart from './WeeklyChart';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        {/* Left content */}
        <div className="hero__content">
          <h1 className="hero__title">
            SaaS Landing<br />Page Template
          </h1>
          <p className="hero__subtitle">
            Manage all your finances in one place. Track spending,
            set goals, and take control of your money with powerful
            insights.
          </p>
          <button className="btn-yellow">Get started</button>
        </div>

        {/* Right visual – dashboard mockup */}
        <div className="hero__visual">
          <div className="dashboard-card">
            <div className="dashboard-card__grid">
              {/* Monthly plan widget */}
              <div className="dash-widget">
                <div className="dash-widget__title">Monthly plan</div>
                <DonutChart />
              </div>
              {/* Spending frequency widget */}
              <div className="dash-widget">
                <div className="dash-widget__title">Spending frequency</div>
                <SpendingChart />
              </div>
              {/* Weekly plan widget – full width */}
              <div className="dash-widget dash-widget--wide">
                <div className="dash-widget__title">Weekly plan</div>
                <WeeklyChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
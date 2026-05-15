import '../styles/Sections.css';
import DonutChart from './DonutChart';
import SpendingChart from './SpendingChart';

export default function Showcase() {
  return (
    <section className="showcase">
      <div className="showcase__wrapper">
        <div className="showcase__app">
          {/* Sidebar */}
          <div className="app-sidebar">
            <div className="app-sidebar__logo">Wallet</div>
            <ul className="app-sidebar__nav">
              <li className="active">
                <a href="#dashboard">Dashboard</a>
              </li>
              <li>
                <a href="#goals">My goals</a>
              </li>
              <li>
                <a href="#transactions">Transactions</a>
              </li>
              <li>
                <a href="#budget">Budget</a>
              </li>
            </ul>
          </div>

          {/* Main content */}
          <div className="app-main">
            {/* Top bar */}
            <div className="app-topbar">
              <div className="app-search">
                🔍 Search Activity
              </div>
              <div className="app-topbar__icons">
                <div className="topbar-icon">
                  ⭐
                  <span className="badge">2</span>
                </div>
                <div className="topbar-icon">
                  🔔
                  <span className="badge">3</span>
                </div>
                <div className="topbar-icon">⚙️</div>
                <div className="topbar-avatar">J</div>
              </div>
            </div>

            {/* Greeting */}
            <div className="dash-greeting">
              <h2>Hello Johnny 👋</h2>
              <p>Here is your report overview</p>
            </div>

            {/* Stats row */}
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-card__label">My balance</div>
                <div className="stat-card__value">121,00€</div>
              </div>
              <div className="stat-card">
                <div className="stat-card__label">Income</div>
                <div className="stat-card__value">
                  64,00€
                  <span className="stat-card__indicator">
                    <span className="indicator-dot up">↑</span>
                  </span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-card__label">Expenses</div>
                <div className="stat-card__value">
                  -33,00€
                  <span className="stat-card__indicator">
                    <span className="indicator-dot down">↓</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Charts row */}
            <div className="charts-row">
              <div className="chart-widget">
                <div className="chart-widget__title">Monthly plan</div>
                <DonutChart />
              </div>
              <div className="chart-widget">
                <div className="chart-widget__title">Spending frequency</div>
                <SpendingChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
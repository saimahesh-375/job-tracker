import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import StatusBadge from "../components/StatusBadge";
import "./Dashboard.css";

function Dashboard() {
  const { jobs } = useJobs();

  const stats = useMemo(() => {
    const total = jobs.length;
    const applied = jobs.filter((job) => job.status === "Applied").length;
    const interview = jobs.filter((job) => job.status === "Interview").length;
    const selected = jobs.filter((job) => job.status === "Selected").length;
    const rejected = jobs.filter((job) => job.status === "Rejected").length;

    const calcPercent = (val) => (total > 0 ? Math.round((val / total) * 100) : 0);

    return {
      total,
      applied,
      interview,
      selected,
      rejected,
      appliedPercent: calcPercent(applied),
      interviewPercent: calcPercent(interview),
      selectedPercent: calcPercent(selected),
      rejectedPercent: calcPercent(rejected),
      interviewRate: total > 0 ? Math.round(((interview + selected) / total) * 100) : 0,
      offerRate: total > 0 ? Math.round((selected / total) * 100) : 0,
      activeCount: applied + interview
    };
  }, [jobs]);

  const recentJobs = useMemo(() => {
    return [...jobs].reverse().slice(0, 4);
  }, [jobs]);

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>Job Application Dashboard</h1>
          <p className="dashboard-subtitle">
            Track your job hunt progress, pipeline metrics, and interview status at a glance.
          </p>
        </div>
        <Link to="/applications" className="dashboard-cta-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Manage Applications
        </Link>
      </div>

      {/* Primary Stat Cards */}
      <div className="dashboard-stats">
        {/* Total Applications */}
        <div className="stat-card stat-card--total">
          <div className="stat-card-top">
            <h3>Total</h3>
            <span className="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </span>
          </div>
          <p className="stat-card-value">{stats.total}</p>
          <div className="stat-card-footer">
            <span className="stat-pill stat-pill--primary">All Time</span>
            <span>Recorded jobs</span>
          </div>
        </div>

        {/* Applied */}
        <div className="stat-card stat-card--applied">
          <div className="stat-card-top">
            <h3>Applied</h3>
            <span className="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </span>
          </div>
          <p className="stat-card-value">{stats.applied}</p>
          <div className="stat-card-footer">
            <span className="stat-pill stat-pill--blue">{stats.appliedPercent}%</span>
            <span>of total</span>
          </div>
        </div>

        {/* Interview */}
        <div className="stat-card stat-card--interview">
          <div className="stat-card-top">
            <h3>Interview</h3>
            <span className="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </span>
          </div>
          <p className="stat-card-value">{stats.interview}</p>
          <div className="stat-card-footer">
            <span className="stat-pill stat-pill--amber">{stats.interviewPercent}%</span>
            <span>of total</span>
          </div>
        </div>

        {/* Selected */}
        <div className="stat-card stat-card--selected">
          <div className="stat-card-top">
            <h3>Selected</h3>
            <span className="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </span>
          </div>
          <p className="stat-card-value">{stats.selected}</p>
          <div className="stat-card-footer">
            <span className="stat-pill stat-pill--emerald">{stats.selectedPercent}%</span>
            <span>offers received</span>
          </div>
        </div>

        {/* Rejected */}
        <div className="stat-card stat-card--rejected">
          <div className="stat-card-top">
            <h3>Rejected</h3>
            <span className="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </span>
          </div>
          <p className="stat-card-value">{stats.rejected}</p>
          <div className="stat-card-footer">
            <span className="stat-pill stat-pill--rose">{stats.rejectedPercent}%</span>
            <span>unsuccessful</span>
          </div>
        </div>
      </div>

      {stats.total > 0 ? (
        <>
          {/* Dashboard Analytics Grid */}
          <div className="dashboard-grid">
            {/* Pipeline Distribution */}
            <div className="dashboard-panel">
              <div className="panel-header">
                <h2 className="panel-title">Application Pipeline</h2>
                <span className="panel-badge">{stats.total} Total</span>
              </div>

              {/* Multi-segment progress bar */}
              <div className="distribution-bar" role="progressbar" aria-valuenow={stats.total} aria-valuemin="0" aria-valuemax={stats.total}>
                <div
                  className="bar-segment bar-segment--applied"
                  style={{ width: `${stats.appliedPercent}%` }}
                  title={`Applied: ${stats.applied} (${stats.appliedPercent}%)`}
                />
                <div
                  className="bar-segment bar-segment--interview"
                  style={{ width: `${stats.interviewPercent}%` }}
                  title={`Interview: ${stats.interview} (${stats.interviewPercent}%)`}
                />
                <div
                  className="bar-segment bar-segment--selected"
                  style={{ width: `${stats.selectedPercent}%` }}
                  title={`Selected: ${stats.selected} (${stats.selectedPercent}%)`}
                />
                <div
                  className="bar-segment bar-segment--rejected"
                  style={{ width: `${stats.rejectedPercent}%` }}
                  title={`Rejected: ${stats.rejected} (${stats.rejectedPercent}%)`}
                />
              </div>

              {/* Legend */}
              <div className="distribution-legend">
                <div className="legend-item">
                  <div className="legend-info">
                    <span className="legend-dot legend-dot--applied" />
                    <span>Applied</span>
                  </div>
                  <span className="legend-val">{stats.applied} ({stats.appliedPercent}%)</span>
                </div>

                <div className="legend-item">
                  <div className="legend-info">
                    <span className="legend-dot legend-dot--interview" />
                    <span>Interview</span>
                  </div>
                  <span className="legend-val">{stats.interview} ({stats.interviewPercent}%)</span>
                </div>

                <div className="legend-item">
                  <div className="legend-info">
                    <span className="legend-dot legend-dot--selected" />
                    <span>Selected</span>
                  </div>
                  <span className="legend-val">{stats.selected} ({stats.selectedPercent}%)</span>
                </div>

                <div className="legend-item">
                  <div className="legend-info">
                    <span className="legend-dot legend-dot--rejected" />
                    <span>Rejected</span>
                  </div>
                  <span className="legend-val">{stats.rejected} ({stats.rejectedPercent}%)</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="dashboard-panel">
              <div className="panel-header">
                <h2 className="panel-title">Conversion Insights</h2>
                <span className="panel-badge">Performance</span>
              </div>

              <div className="key-metrics">
                <div className="metric-row">
                  <div>
                    <h4 className="metric-row-title">Active Applications</h4>
                    <p className="metric-row-desc">Currently in Applied or Interview stage</p>
                  </div>
                  <span className="metric-row-value">{stats.activeCount}</span>
                </div>

                <div className="metric-row">
                  <div>
                    <h4 className="metric-row-title">Interview Rate</h4>
                    <p className="metric-row-desc">Applications reaching interview stage</p>
                  </div>
                  <span className="metric-row-value">{stats.interviewRate}%</span>
                </div>

                <div className="metric-row">
                  <div>
                    <h4 className="metric-row-title">Offer Rate</h4>
                    <p className="metric-row-desc">Applications resulting in selection</p>
                  </div>
                  <span className="metric-row-value">{stats.offerRate}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Applications Section */}
          <div className="dashboard-panel">
            <div className="panel-header">
              <h2 className="panel-title">Recent Applications</h2>
              <Link to="/applications" className="panel-badge" style={{ textDecoration: "none" }}>
                View All &rarr;
              </Link>
            </div>

            <div className="recent-list">
              {recentJobs.map((job) => (
                <div key={job.id} className="recent-item">
                  <div className="recent-info">
                    <h4>{job.company}</h4>
                    <p>{job.role}</p>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Empty State */
        <div className="dashboard-empty">
          <div className="dashboard-empty-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <h3>No applications yet</h3>
          <p>
            You haven't tracked any job applications yet. Start adding the companies and roles you've applied to!
          </p>
          <Link to="/applications" className="dashboard-cta-btn">
            + Add Your First Application
          </Link>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

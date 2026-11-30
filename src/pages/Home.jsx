import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">
      <span className="home-label">YOUR CAREER, ORGANIZED</span>
      <h1>Welcome to JobTracker</h1>
      <p>
        Keep every application organized, track your interview pipeline,
        and stay ready for your next career opportunity.
      </p>

      <div className="home-cta-group">
        <Link to="/dashboard" className="primary-btn">
          Go to Dashboard
        </Link>
        <Link to="/applications" className="secondary-btn">
          View Applications
        </Link>
      </div>
    </main>
  );
}

export default Home;

import { useAuth0 } from "@auth0/auth0-react";

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  if (isLoading) {
    return (
      <div className="auth-fallback-page">
        <div className="auth-card">
          <div className="auth-spinner" />
          <h2>Loading...</h2>
          <p>Verifying authentication status</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="auth-fallback-page">
        <div className="auth-card">
          <h2>Authentication Required</h2>
          <p>Please log in with Auth0 to view and manage your job tracker data.</p>
          <button className="primary-btn" onClick={() => loginWithRedirect()}>
            Log In to Continue
          </button>
        </div>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;

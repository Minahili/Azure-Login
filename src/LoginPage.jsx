import { useMsal, useIsAuthenticated } from "@azure/msal-react";
import { loginRequest } from "./authConfig";
import "./LoginPage.css";

function LoginPage() {
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  const handleLogin = () => {
    instance.loginRedirect(loginRequest).catch((e) => {
      console.error("Login failed:", e);
    });
  };

  const handleLogout = () => {
    instance.logoutRedirect().catch((e) => {
      console.error("Logout failed:", e);
    });
  };

  const user = accounts[0];

  return (
    <div className="page-wrapper">
      <div className="card">
        {/* Logo / Icon */}
        <div className="icon-ring">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M4 4H17V17H4V4Z" fill="#F25022" />
            <path d="M19 4H32V17H19V4Z" fill="#7FBA00" />
            <path d="M4 19H17V32H4V19Z" fill="#00A4EF" />
            <path d="M19 19H32V32H19V19Z" fill="#FFB900" />
          </svg>
        </div>

        {!isAuthenticated ? (
          <>
            <h1 className="title">Welcome Back</h1>
            <p className="subtitle">
              Sign in with your Microsoft account to continue
            </p>

            <button className="login-btn" onClick={handleLogin}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M2 2H9.5V9.5H2V2Z" fill="#F25022" />
                <path d="M10.5 2H18V9.5H10.5V2Z" fill="#7FBA00" />
                <path d="M2 10.5H9.5V18H2V10.5Z" fill="#00A4EF" />
                <path d="M10.5 10.5H18V18H10.5V10.5Z" fill="#FFB900" />
              </svg>
              Sign in with Microsoft
            </button>

           
          </>
        ) : (
          <>
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <h1 className="title">Hello, {user?.name?.split(" ")[0]}!</h1>
            <p className="subtitle">{user?.username}</p>

            <div className="info-box">
              <div className="info-row">
                <span className="info-label">Full Name</span>
                <span className="info-value">{user?.name}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email</span>
                <span className="info-value">{user?.username}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Tenant</span>
                <span className="info-value">{user?.tenantId?.slice(0, 8)}…</span>
              </div>
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Sign Out
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginPage;

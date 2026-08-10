import { useAuth } from '../auth';

export default function ManagerDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="page-shell">
      <div className="dashboard-card">
        <header>
          <h1>Manager Dashboard</h1>
          <p>Welcome back, {user?.username}.</p>
        </header>
        <section>
          <p>Review team performance and approve leads.</p>
        </section>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

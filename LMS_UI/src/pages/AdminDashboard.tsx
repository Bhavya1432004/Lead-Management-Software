import { useAuth } from '../auth';

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="page-shell">
      <div className="dashboard-card">
        <header>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.username}.</p>
        </header>
        <section>
          <p>Manage users, leads, and system configuration.</p>
        </section>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

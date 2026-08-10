import { useAuth } from '../auth';

export default function SalesDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="page-shell">
      <div className="dashboard-card">
        <header>
          <h1>Sales Dashboard</h1>
          <p>Welcome back, {user?.username}.</p>
        </header>
        <section>
          <p>Track leads and update client interactions.</p>
        </section>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

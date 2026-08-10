import { FormEvent, useState } from 'react';
import { useAuth } from '../auth';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      await login(username, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    }
  };

  return (
    <div className="page-shell">
      <div className="login-card">
        <h1>Lead Management Software</h1>
        <p>Sign in to continue.</p>
        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="admin, sales, manager"
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </label>
          {error && <div className="error-message">{error}</div>}
          <button type="submit">Sign in</button>
        </form>
        <div className="login-hint">
          Use <strong>admin</strong>, <strong>sales</strong>, or <strong>manager</strong> as username for demo role routing.
        </div>
      </div>
    </div>
  );
}

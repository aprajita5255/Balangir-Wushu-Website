import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin/dashboard';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);
      try {
        await login({ email, password });
        navigate(from, { replace: true });
      } catch (err) {
        setError(err.message || 'Invalid email or password');
      } finally {
        setLoading(false);
      }
    },
    [email, password, login, navigate, from]
  );

  return (
    <div className="min-h-screen bg-dark-background flex items-center justify-center px-6">
      <div className="w-full max-w-md p-8 bg-dark-surface-container border border-dark-outline rounded-lg">
        <div className="text-center mb-8">
          <img
            src="/assets/images/logo/bdwa-logo-256.webp"
            alt="Balangir District Wushu Association"
            className="w-16 h-16 mx-auto mb-4 rounded-full object-cover border border-dark-outline"
          />
          <h1 className="text-headline-lg font-heading font-medium text-dark-on-surface mb-2">
            Admin Portal
          </h1>
          <p className="text-body-sm text-dark-on-surface-variant">
            Balangir District Wushu Association
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error flex items-start gap-3"
            >
              <span className="material-symbols-outlined text-error shrink-0" aria-hidden="true">
                error
              </span>
              {error}
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-label-md text-dark-on-surface">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@bdwa.example.org"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-label-md text-dark-on-surface">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none pr-12"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input
              id="rememberMe"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border border-dark-outline bg-dark-surface text-primary focus:ring-1 focus:ring-primary"
            />
            <label
              htmlFor="rememberMe"
              className="text-body-sm text-dark-on-surface-variant cursor-pointer"
            >
              Remember me
            </label>
          </div>
          <PrimaryButton type="submit" disabled={loading} className="w-full">
            {loading ? 'Signing in…' : 'Sign In'}
          </PrimaryButton>
          <p className="text-center text-body-sm text-dark-on-surface-variant mt-4">
            <Link
              to="/admin/forgot-password"
              className="text-dark-crimson-text hover:text-primary transition-colors"
            >
              Forgot password?
            </Link>
          </p>
        </form>

        <p className="text-center text-body-sm text-dark-on-surface-variant mt-8">
          Don't have an account?{' '}
          <span className="text-dark-crimson-text hover:text-primary transition-colors cursor-pointer">
            Contact Platform Admin
          </span>
        </p>
      </div>
    </div>
  );
}

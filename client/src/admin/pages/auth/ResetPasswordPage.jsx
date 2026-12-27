import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { TextField } from '../../../components/common/TextField.jsx';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
      }
      await resetPassword(token, { password });
      setMessage('Password reset successful. You can now sign in.');
    } catch (err) {
      setError(err.message || 'Password reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-background flex items-center justify-center">
      <div className="w-full max-w-md p-6">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center mx-auto mb-4 text-label-sm font-medium">
            BD
          </div>
          <h1 className="text-headline-lg font-heading font-medium text-dark-on-surface">
            Reset Password
          </h1>
          <p className="text-body-sm text-dark-on-surface-variant mt-2">Enter your new password</p>
        </div>

        {message && (
          <div className="rounded-sm border border-primary/20 bg-primary/5 p-4 text-body-sm text-primary mb-6">
            {message}
          </div>
        )}
        {error && (
          <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField
            id="password"
            label="New Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <TextField
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <PrimaryButton type="submit" disabled={loading} className="w-full">
            {loading ? 'Resetting…' : 'Reset Password'}
          </PrimaryButton>
        </form>

        <p className="text-center text-body-sm text-dark-on-surface-variant mt-6">
          Already have a token?{' '}
          <Link to="/admin/login" className="text-dark-crimson-text hover:text-primary">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

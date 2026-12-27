import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { TextField } from '../../../components/common/TextField.jsx';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await forgotPassword({ email });
      setMessage('Password reset instructions sent to your email.');
    } catch (err) {
      setError(err.message || 'Failed to send reset instructions');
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
            Forgot Password
          </h1>
          <p className="text-body-sm text-dark-on-surface-variant mt-2">
            Enter your email to reset your password
          </p>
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
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <PrimaryButton type="submit" disabled={loading} className="w-full">
            {loading ? 'Sending…' : 'Send Reset Instructions'}
          </PrimaryButton>
        </form>

        <p className="text-center text-body-sm text-dark-on-surface-variant mt-6">
          Remember your password?{' '}
          <Link to="/admin/login" className="text-dark-crimson-text hover:text-primary">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

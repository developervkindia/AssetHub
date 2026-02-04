/**
 * Forgot Password Page
 * Dark theme with Air.inc inspired design
 */

import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../lib/auth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Alert } from '../components/ui/Alert';
import { Logo } from '../components/ui/Logo';
import { isApiError } from '../lib/auth';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSuccess(false);
    setIsLoading(true);

    try {
      await authApi.forgotPassword({ email });
      setSuccess(true);
    } catch (err) {
      if (isApiError(err)) {
        if (err.errors) {
          const errors: Record<string, string> = {};
          Object.keys(err.errors).forEach((key) => {
            errors[key] = Array.isArray(err.errors![key])
              ? err.errors![key][0]
              : err.errors![key];
          });
          setFieldErrors(errors);
        } else {
          setError(err.message || 'Failed to send reset link. Please try again.');
        }
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-air-blue-900 px-4 py-12 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-air-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float"></div>
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-air-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-8 animate-fade-in">
            <Logo to="/" size="lg" className="mb-2" />
          </div>

          <div className="bg-air-blue-800/50 backdrop-blur-sm border border-air-blue-700/50 rounded-2xl p-8 shadow-[0_20px_60px_rgba(59,130,246,0.3)] animate-fade-in-up text-center">
            <div className="mb-6">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-air-blue-700/50 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                <svg
                  className="h-8 w-8 text-air-blue-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Check your email</h1>
            <p className="text-air-gray-300 mb-8">
              We've sent a password reset link to <strong className="text-white">{email}</strong>
            </p>
            <Link to="/login">
              <Button className="w-full bg-air-blue-500 text-white hover:bg-air-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] rounded-md transition-all duration-300">
                Back to login
              </Button>
            </Link>
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-sm text-air-gray-400 hover:text-white transition-colors"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-air-blue-900 px-4 py-12 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-air-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-air-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <Logo to="/" size="lg" className="mb-2" />
          <p className="text-air-gray-400 text-sm">Reset your password</p>
        </div>

        <div className="bg-air-blue-800/50 backdrop-blur-sm border border-air-blue-700/50 rounded-2xl p-8 shadow-[0_20px_60px_rgba(59,130,246,0.3)] animate-fade-in-up">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Forgot password?</h1>
            <p className="text-air-gray-300">
              Enter your email and we'll send you a reset link
            </p>
          </div>

          {error && (
            <div className="mb-6 animate-slide-down">
              <Alert type="error" message={error} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              type="email"
              label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={fieldErrors.email}
              placeholder="you@example.com"
              required
              autoComplete="email"
              disabled={isLoading}
            />

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full bg-air-blue-500 text-white hover:bg-air-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] rounded-md transition-all duration-300"
              disabled={isLoading}
            >
              Send reset link
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-air-blue-700/50">
            <p className="text-center text-sm text-air-gray-400">
              Remember your password?{' '}
              <Link
                to="/login"
                className="font-medium text-air-blue-300 hover:text-air-blue-200 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-air-gray-400 hover:text-white transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

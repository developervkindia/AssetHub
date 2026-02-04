/**
 * Login Page
 * Dark theme with Air.inc inspired design
 */

import { useState, useEffect, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Alert } from '../components/ui/Alert';
import { Logo } from '../components/ui/Logo';
import { isApiError } from '../lib/auth';

export function Login() {
  const navigate = useNavigate();
  const { login, authenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Redirect if already authenticated
  useEffect(() => {
    if (authenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [authenticated, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsLoading(true);

    try {
      await login(email, password, remember);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      if (isApiError(err)) {
        if (err.errors) {
          const errors: Record<string, string> = {};
          Object.keys(err.errors).forEach((key) => {
            errors[key] = Array.isArray(err.errors![key])
              ? err.errors![key][0]
              : String(err.errors![key]);
          });
          setFieldErrors(errors);
        } else {
          setError(err.message || 'Login failed. Please check your credentials.');
        }
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-air-blue-900 px-4 py-12 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-air-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-air-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo/Brand */}
        <div className="text-center mb-8 animate-fade-in">
          <Logo to="/" size="lg" className="mb-2" />
          <p className="text-air-gray-400 text-sm">Sign in to your account</p>
        </div>

        <div className="bg-air-blue-800/50 backdrop-blur-sm border border-air-blue-700/50 rounded-2xl p-8 shadow-[0_20px_60px_rgba(59,130,246,0.3)] animate-fade-in-up">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
            <p className="text-air-gray-300">Sign in to continue to AssetHub</p>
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

            <Input
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={fieldErrors.password}
              placeholder="••••••••"
              required
              autoComplete="current-password"
              disabled={isLoading}
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-air-blue-700/50 text-air-blue-500 focus:ring-air-blue-500 focus:ring-2 bg-air-blue-900/50"
                  disabled={isLoading}
                />
                <span className="ml-2 text-sm text-air-gray-300">Remember me</span>
              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-medium text-air-blue-300 hover:text-air-blue-200 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full bg-air-blue-500 text-white hover:bg-air-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] rounded-md transition-all duration-300"
              disabled={isLoading}
            >
              Sign in
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-air-blue-700/50">
            <p className="text-center text-sm text-air-gray-400">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-medium text-air-blue-300 hover:text-air-blue-200 transition-colors"
              >
                Sign up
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

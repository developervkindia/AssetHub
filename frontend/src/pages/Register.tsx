/**
 * Register Page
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

export function Register() {
  const navigate = useNavigate();
  const { register, authenticated } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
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
      await register(name, email, password, passwordConfirmation);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      if (isApiError(err)) {
        if (err.errors) {
          // Convert array errors to string
          const errors: Record<string, string> = {};
          Object.keys(err.errors).forEach((key) => {
            errors[key] = Array.isArray(err.errors![key])
              ? err.errors![key][0]
              : err.errors![key];
          });
          setFieldErrors(errors);
        } else {
          setError(err.message || 'Registration failed. Please try again.');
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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-air-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-air-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo/Brand */}
        <div className="text-center mb-8 animate-fade-in">
          <Link to="/" className="inline-block text-2xl font-bold text-white mb-2 hover:text-air-blue-300 transition-colors">
            <Logo to="/" size="lg" />
          </Link>
          <p className="text-air-gray-400 text-sm">Create your account</p>
        </div>

        <div className="bg-air-blue-800/50 backdrop-blur-sm border border-air-blue-700/50 rounded-2xl p-8 shadow-[0_20px_60px_rgba(59,130,246,0.3)] animate-fade-in-up">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Create account</h1>
            <p className="text-air-gray-300">Get started with AssetHub</p>
          </div>

          {error && (
            <div className="mb-6 animate-slide-down">
              <Alert type="error" message={error} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              type="text"
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={fieldErrors.name}
              placeholder="John Doe"
              required
              autoComplete="name"
              disabled={isLoading}
            />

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
              autoComplete="new-password"
              disabled={isLoading}
            />

            <Input
              type="password"
              label="Confirm password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              error={fieldErrors.password_confirmation}
              placeholder="••••••••"
              required
              autoComplete="new-password"
              disabled={isLoading}
            />

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full bg-air-blue-500 text-white hover:bg-air-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] rounded-md transition-all duration-300"
              disabled={isLoading}
            >
              Create account
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-air-blue-700/50">
            <p className="text-center text-sm text-air-gray-400">
              Already have an account?{' '}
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

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, AlertCircle } from 'lucide-react';

export default function Auth({ mode = 'signup', user, onSignUp, onSignIn }) {
  const baseUrl = import.meta.env.BASE_URL;
  const navigate = useNavigate();
  const location = useLocation();
  const isSignUp = mode === 'signup';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const destination = location.state?.from || '/journal';

  if (user) {
    return (
      <main className="sm-shell py-16 flex-1 flex items-center justify-center">
        <div className="sm-card rounded-3xl p-8 sm:p-10 max-w-md w-full text-center flex flex-col items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-sm-primary-soft text-sm-primary flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="font-editorial text-3xl font-normal text-sm-ink m-0">
            Welcome back, {user.name}.
          </h1>
          <p className="text-sm text-sm-ink-secondary m-0">
            Your encrypted journal sync is active for <strong>{user.email}</strong>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/journal" className="sm-btn-primary px-6 py-2.5 text-xs no-underline">
              <span>Open Journal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/chat" className="sm-btn-secondary px-5 py-2.5 text-xs no-underline">
              <span>Start Session</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (isSignUp) {
        await onSignUp({ name, email, password });
      } else {
        await onSignIn({ email, password });
      }
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err?.message || 'Unable to continue right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="sm-shell py-12 lg:py-16 flex-1 flex items-center justify-center">
      <div className="w-full max-w-4xl rounded-3xl overflow-hidden border border-sm-border bg-sm-surface shadow-sm-lg grid grid-cols-1 lg:grid-cols-12">
        {/* Editorial Photo Column */}
        <div className="hidden lg:flex lg:col-span-5 relative min-h-[520px] items-end">
          <img
            src={`${baseUrl}images/privacy-stillness.jpg`}
            alt="Warm afternoon light and botanical shadows over a linen journal"
            className="absolute inset-0 w-full h-full object-cover sm-photo"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,24,21,0.22) 0%, rgba(16,24,21,0.86) 100%)',
            }}
          />
          <div className="relative z-10 p-8 flex flex-col gap-4 text-white">
            <h2 className="font-editorial text-3xl font-normal leading-tight m-0">
              Your reflections, wherever you are.
            </h2>
            <ul className="m-0 p-0 list-none flex flex-col gap-2 text-xs text-white/85">
              <li className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-[#8fb8a2] shrink-0" />
                <span>Encrypted journal backup across devices</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8fb8a2] shrink-0" />
                <span>Delete your account and data anytime</span>
              </li>
              <li className="flex items-center gap-2">
                <EyeOff className="w-3.5 h-3.5 text-[#d89671] shrink-0" />
                <span>Off-the-Record stays completely unrecorded</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center gap-6">
          {/* Segmented Switch */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-sm-surface-muted border border-sm-border">
            <Link
              to="/signup"
              onClick={() => setError('')}
              className={`py-2 rounded-full text-center text-xs font-semibold no-underline transition-colors ${
                isSignUp
                  ? 'bg-sm-surface text-sm-primary shadow-sm-sm'
                  : 'text-sm-ink-muted hover:text-sm-ink'
              }`}
            >
              Create Account
            </Link>
            <Link
              to="/signin"
              onClick={() => setError('')}
              className={`py-2 rounded-full text-center text-xs font-semibold no-underline transition-colors ${
                !isSignUp
                  ? 'bg-sm-surface text-sm-primary shadow-sm-sm'
                  : 'text-sm-ink-muted hover:text-sm-ink'
              }`}
            >
              Sign In
            </Link>
          </div>

          <div>
            <h1 className="font-editorial text-3xl font-normal text-sm-ink m-0">
              {isSignUp ? 'Save your sanctuary.' : 'Welcome back.'}
            </h1>
            <p className="text-sm text-sm-ink-secondary mt-1.5 mb-0">
              {isSignUp
                ? 'Optional — sync your private journal securely across devices.'
                : 'Sign in to access your synced reflections.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-sm-crisis-border bg-sm-crisis-bg text-sm-crisis-ink text-xs"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isSignUp && (
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-sm-ink-secondary">
                  First name <span className="text-sm-ink-muted">(optional)</span>
                </span>
                <input
                  type="text"
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="How should we greet you?"
                  className="px-4 py-2.5 rounded-xl border border-sm-border-strong bg-sm-bg text-sm text-sm-ink placeholder:text-sm-ink-muted outline-none focus:border-sm-primary"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-sm-ink-secondary">Email</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="px-4 py-2.5 rounded-xl border border-sm-border-strong bg-sm-bg text-sm text-sm-ink placeholder:text-sm-ink-muted outline-none focus:border-sm-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-sm-ink-secondary">
                Password {isSignUp && <span className="text-sm-ink-muted">(8+ characters)</span>}
              </span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={isSignUp ? 8 : 1}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 pr-11 rounded-xl border border-sm-border-strong bg-sm-bg text-sm text-sm-ink placeholder:text-sm-ink-muted outline-none focus:border-sm-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-sm-ink-muted hover:text-sm-ink"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="sm-btn-primary py-3 text-sm mt-1"
            >
              <span>
                {submitting
                  ? isSignUp
                    ? 'Creating account...'
                    : 'Signing in...'
                  : isSignUp
                  ? 'Create Account'
                  : 'Sign In'}
              </span>
              {!submitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="pt-4 border-t border-sm-border flex items-center justify-between gap-3 flex-wrap">
            <span className="text-xs text-sm-ink-muted">Prefer zero account?</span>
            <Link
              to="/chat"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sm-primary no-underline hover:underline"
            >
              <span>Continue anonymously</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

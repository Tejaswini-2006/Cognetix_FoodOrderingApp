import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate(redirectUrl);
    } else {
      setError(result.error);
    }
  };

  const handleFillDemoUser = () => {
    setEmail('user@quickbite.com');
    setPassword('User@123');
    setError(null);
  };

  const handleFillDemoAdmin = () => {
    setEmail('admin@quickbite.com');
    setPassword('Admin@123');
    setError(null);
  };

  return (
    <div className="auth-page">
      <div className="container auth-container">
        <div className="auth-card card">
          <div className="auth-header">
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">
              Sign in to your QuickBite account to place orders and track delivery.
            </p>
          </div>

          {/* Quick Demo Credentials Box */}
          <div className="demo-credentials-box">
            <div className="demo-box-header">
              <Sparkles size={16} className="icon-orange" />
              <span>Quick Demo Sign-In (Internship Testing)</span>
            </div>
            <div className="demo-btns-grid">
              <button
                type="button"
                onClick={handleFillDemoUser}
                className="btn btn-secondary btn-sm demo-fill-btn"
              >
                👤 Customer Demo
              </button>
              <button
                type="button"
                onClick={handleFillDemoAdmin}
                className="btn btn-secondary btn-sm demo-fill-btn"
              >
                🛡️ Admin Demo
              </button>
            </div>
          </div>

          {error && (
            <div className="alert-error card mb-3">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input with-left-icon"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input with-left-icon"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-block btn-lg auth-submit-btn"
            >
              {loading ? 'Authenticating...' : 'Sign In'} <LogIn size={18} />
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account yet?{' '}
              <Link to={`/register?redirect=${encodeURIComponent(redirectUrl)}`} className="auth-link">
                Sign Up Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

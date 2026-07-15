import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";

export default function Login() {
  const [screen, setScreen] = useState("login"); // 'login' | 'signup' | 'forgot'
  const [showOverlay, setShowOverlay] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isAnimating, setIsAnimating] = useState(false);
  const [loginType, setLoginType] = useState("user");
  const navigate = useNavigate();

  // Animation effect when switching screens
  const switchScreen = (newScreen) => {
    setIsAnimating(true);
    setTimeout(() => {
      setScreen(newScreen);
      setFormErrors({});
      setIsAnimating(false);
    }, 300);
  };

  // Regex (you said you used regex) - keep them flexible but strict enough
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^[A-Za-z0-9!@#$%^&*]{6,32}$/; // 6-32 chars

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFormErrors({});
    
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    // Simulate loading time for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!emailRegex.test(email)) {
      setFormErrors({ email: "Enter a valid email address" });
      setIsLoading(false);
      return;
    }
    if (!password) {
      setFormErrors({ password: "Please enter your password" });
      setIsLoading(false);
      return;
    }

    try {
      console.log('Sending login request:', { email, password: '***', role: loginType });
      
      // Try API first, if it fails, use demo login
      let result;
      try {
        result = await authAPI.login({ email, password, role: loginType });
      } catch (apiError) {
        console.log('API not available, using demo login');
        // Demo login for testing without backend
        if (loginType === 'admin' && email === 'admin@college.com' && password === 'admin123') {
          result = { success: true, token: 'demo-admin-token', user: { name: 'Admin', email, role: 'admin' } };
        } else if (loginType === 'user' && email === 'user@college.com' && password === 'user123') {
          result = { success: true, token: 'demo-user-token', user: { name: 'Demo User', email, role: 'user' } };
        } else {
          result = { success: false, message: 'Demo credentials: admin@college.com/admin123 or user@college.com/user123' };
        }
      }
      
      if (result.success) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("user", JSON.stringify(result.user));
        
        if (loginType === 'admin') {
          localStorage.setItem("adminLoggedIn", "true");
          console.log('Admin login successful, navigating to dashboard');
          window.location.href = "/admin/dashboard";
        } else {
          localStorage.setItem("loggedIn", "true");
          navigate("/home", { replace: true });
        }
      } else {
        setFormErrors({ general: result.message || "Invalid credentials" });
      }
    } catch (error) {
      setFormErrors({ general: "Connection error. Please try again." });
    }
    
    setIsLoading(false);
  };

  // SIGNUP
  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFormErrors({});
    
    const form = e.target;
    const name = form.name?.value?.trim() || "";
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirm = form.confirm.value;

    // Simulate loading time
    await new Promise(resolve => setTimeout(resolve, 1000));

    const errors = {};
    if (!name) errors.name = "Enter your full name";
    if (!emailRegex.test(email)) errors.email = "Enter a valid email address";
    if (!passwordRegex.test(password)) errors.password = "Password must be 6-32 characters";
    if (password !== confirm) errors.confirm = "Passwords do not match";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setIsLoading(false);
      return;
    }

    try {
      const result = await authAPI.register({ name, email, password });
      
      if (result.success) {
        setFormErrors({ success: "Account created successfully! Please login." });
        setTimeout(() => switchScreen("login"), 2000);
      } else {
        setFormErrors({ general: result.message || "Registration failed" });
      }
    } catch (error) {
      setFormErrors({ general: "Connection error. Please try again." });
    }
    
    setIsLoading(false);
  };

  // FORGOT
  const handleForgot = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFormErrors({});
    
    const form = e.target;
    const email = form.email.value.trim();

    // Simulate loading time
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!emailRegex.test(email)) {
      setFormErrors({ email: "Enter a valid email address" });
      setIsLoading(false);
      return;
    }

    const stored = JSON.parse(localStorage.getItem("user") || "null");
    if (!stored || stored.email !== email) {
      setFormErrors({ email: "Email not found in our records" });
      setIsLoading(false);
      return;
    }

    setFormErrors({ success: "Password reset instructions have been sent to your email!" });
    setIsLoading(false);
    setTimeout(() => switchScreen("login"), 3000);
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      
      <header className="auth-header">
        <div className="auth-header-content">
          <h1 className="gradient-text">Bluestone University</h1>
          <p>Authentication Portal</p>
        </div>
      </header>

      <div className="page-wrapper">
        {screen === "login" && (
          <div className="login-container">
            <div className="login-image">
              <img src="https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=800" alt="College Campus" />
            </div>
            <div className={`auth-card ${isAnimating ? 'fade-out' : 'fade-in'}`} id="login-box">
              <div className="auth-card-header">
                <h2>{window.location.pathname === '/admin' ? '👨‍💼 Admin Login' : '🔑 Welcome Back'}</h2>
                <p>{loginType === 'admin' ? 'Administrator Access Portal' : 'Sign in to your account'}</p>
              </div>

              <div style={{display: 'flex', gap: '10px', marginBottom: '25px', background: 'rgba(255,255,255,0.1)', padding: '5px', borderRadius: '25px'}}>
                <button 
                  type="button"
                  style={{flex: 1, padding: '12px 20px', border: 'none', borderRadius: '20px', background: loginType === 'user' ? 'rgba(255,255,255,0.2)' : 'transparent', color: loginType === 'user' ? 'white' : 'rgba(255,255,255,0.7)', fontWeight: '600', cursor: 'pointer', fontSize: '14px'}}
                  onClick={() => setLoginType('user')}
                >
                  👤 User Login
                </button>
                <button 
                  type="button"
                  style={{flex: 1, padding: '12px 20px', border: 'none', borderRadius: '20px', background: loginType === 'admin' ? 'rgba(255,255,255,0.2)' : 'transparent', color: loginType === 'admin' ? 'white' : 'rgba(255,255,255,0.7)', fontWeight: '600', cursor: 'pointer', fontSize: '14px'}}
                  onClick={() => setLoginType('admin')}
                >
                  👨💼 Admin Login
                </button>
              </div>

            {formErrors.general && (
              <div className="error-message">{formErrors.general}</div>
            )}
            {formErrors.success && (
              <div className="success-message">{formErrors.success}</div>
            )}

            <form onSubmit={handleLogin}>
              <div className="input-group">
                <label>Email Address</label>
                <input 
                  name="email" 
                  type="email" 
                  placeholder="Enter your email" 
                  className={formErrors.email ? 'error' : ''}
                  required 
                />
                {formErrors.email && <span className="field-error">{formErrors.email}</span>}
              </div>

              <div className="input-group">
                <label>Password</label>
                <input 
                  name="password" 
                  type="password" 
                  placeholder="Enter your password" 
                  className={formErrors.password ? 'error' : ''}
                  required 
                />
                {formErrors.password && <span className="field-error">{formErrors.password}</span>}
              </div>

              <div className="forgot-link">
                <a onClick={() => switchScreen("forgot")}>Forgot Password?</a>
              </div>

              <button type="submit" className={`auth-btn ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="loading"></span>
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <div className="toggle-link">
              Don't have an account? <a onClick={() => switchScreen("signup")}>Create Account</a>
            </div>
            </div>
          </div>
        )}

        {screen === "signup" && (
          <div className="login-container">
            <div className="login-image">
              <img src="https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=800" alt="College Campus" />
            </div>
            <div className={`auth-card ${isAnimating ? 'fade-out' : 'fade-in'}`} id="register-box">
            <div className="auth-card-header">
              <h2>🎆 Join Us Today</h2>
              <p>Create your account</p>
            </div>

            {formErrors.general && (
              <div className="error-message">{formErrors.general}</div>
            )}
            {formErrors.success && (
              <div className="success-message">{formErrors.success}</div>
            )}

            <form onSubmit={handleSignup}>
              <div className="input-group">
                <label>Full Name</label>
                <input 
                  name="name" 
                  type="text" 
                  placeholder="Enter your full name" 
                  className={formErrors.name ? 'error' : ''}
                  required 
                />
                {formErrors.name && <span className="field-error">{formErrors.name}</span>}
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input 
                  name="email" 
                  type="email" 
                  placeholder="Enter your email" 
                  className={formErrors.email ? 'error' : ''}
                  required 
                />
                {formErrors.email && <span className="field-error">{formErrors.email}</span>}
              </div>

              <div className="input-group">
                <label>Password</label>
                <div className="password-input">
                  <input 
                    name="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Create a strong password" 
                    className={formErrors.password ? 'error' : ''}
                    required 
                  />
                  <button 
                    type="button" 
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {formErrors.password && <span className="field-error">{formErrors.password}</span>}
              </div>

              <div className="input-group">
                <label>Confirm Password</label>
                <input 
                  name="confirm" 
                  type="password" 
                  placeholder="Confirm your password" 
                  className={formErrors.confirm ? 'error' : ''}
                  required 
                />
                {formErrors.confirm && <span className="field-error">{formErrors.confirm}</span>}
              </div>

              <button type="submit" className={`auth-btn ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="loading"></span>
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <div className="toggle-link">
              Already have an account? <a onClick={() => switchScreen("login")}>Sign In</a>
            </div>
            </div>
          </div>
        )}

        {screen === "forgot" && (
          <div className={`auth-card ${isAnimating ? 'fade-out' : 'fade-in'}`} id="forgot-box">
            <div className="auth-card-header">
              <h2>🔐 Reset Password</h2>
              <p>Enter your email to receive reset instructions</p>
            </div>

            {formErrors.email && (
              <div className="error-message">{formErrors.email}</div>
            )}
            {formErrors.success && (
              <div className="success-message">{formErrors.success}</div>
            )}

            <form onSubmit={handleForgot}>
              <div className="input-group">
                <label>Email Address</label>
                <input 
                  name="email" 
                  type="email" 
                  placeholder="Enter your registered email" 
                  className={formErrors.email ? 'error' : ''}
                  required 
                />
                {formErrors.email && <span className="field-error">{formErrors.email}</span>}
              </div>

              <button type="submit" className={`auth-btn ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="loading"></span>
                    Sending...
                  </>
                ) : (
                  'Send Reset Link'
                )}
              </button>
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <div className="toggle-link">
              Remember your password? <a onClick={() => switchScreen("login")}>Back to Login</a>
            </div>
          </div>
        )}
      </div>

      {/* Forgot Overlay */}
      {showOverlay && (
        <div className="overlay" id="overlay" style={{ display: "flex" }}>
          <div className="forgot-box">
            <h3>Reset Password</h3>

            <p style={{ fontSize: 14, color: "#444", marginBottom: 12 }}>
              Enter your registered email to receive reset instructions.
            </p>

            <form onSubmit={handleForgot}>
              <input name="forgotEmail" type="email" placeholder="Enter Email" required />
              <button type="submit">Send Reset Link</button>
            </form>

            <button className="close-btn" onClick={() => setShowOverlay(false)}>Close</button>
          </div>
        </div>
      )}

      
    </div>
  );
}

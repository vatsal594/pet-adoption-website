import React, { useState, useEffect } from "react";
import { useLogin } from "../../hooks/useLogin";
import { useSignup } from "../../hooks/useSignup";
import "./auth.css";

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState([]);
  const { login, loginError, isLoading } = useLogin();
  const { signup, signupError, signupIsLoading } = useSignup();

  useEffect(() => {
    if (loginError) showError(loginError);
  }, [loginError]);

  useEffect(() => {
    if (signupError) showError(signupError);
  }, [signupError]);

  const showError = (errorMsg) => {
    setErrors((prevErrors) => [...prevErrors.slice(-3), errorMsg]);
    setTimeout(() => setErrors((prevErrors) => prevErrors.slice(1)), 3000);
  };

  const handleSwap = () => {
    setIsSignUp(!isSignUp);
    setName("");
    setEmail("");
    setPassword("");
    setErrors([]);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isSignUp) {
      await signup(name, email.toLowerCase(), password);
    } else {
      await login(email.toLowerCase(), password);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>{isSignUp ? "Create Account" : "Sign In"}</h1>

        <form className="auth-form" onSubmit={handleAuth}>
          {isSignUp && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="password-container">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "👁️" : "🙈"}
            </button>
          </div>

          <button type="submit" disabled={isSignUp ? signupIsLoading : isLoading}>
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        {errors.length > 0 && (
          <div className="error-box">
            {errors.map((error, index) => (
              <p key={index} className="error-text">{error}</p>
            ))}
          </div>
        )}

        <button className="toggle-button" onClick={handleSwap}>
          {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
};

export default Auth;

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { ENDPOINTS, apiFetch } from "../../services/api";

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

export default function Login({ onGoRegister }) {
  const { login } = useAuth();
  const [form,    setForm]    = useState({ email: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  const setField = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(err => ({ ...err, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.email)    e.email    = "Email is required!";
    if (!form.password) e.password = "Password is required!";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    setLoading(true);
    try {
      const body = await apiFetch(ENDPOINTS.login, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(form),
      });
      login(body.token, body.user);
    } catch (err) {
      setErrors({ server: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-brand">
        <div className="auth-logo">R</div>
        <div>
          <strong>Remedios</strong>
          <small>Plastic Ware &amp; Native Products</small>
        </div>
      </div>

      <h2 className="auth-title">Welcome back</h2>
      <p className="auth-sub">Sign in to your account to continue</p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>

        <div className="input-field">
          <label htmlFor="email">Email</label>
          <input
            id="email" name="email" type="email"
            placeholder="you@email.com"
            value={form.email} onChange={setField}
            onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); document.getElementById("password").focus(); }}}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="input-field">
          <label htmlFor="password">Password</label>
          <div className="pwd-wrap">
            <input
              id="password" name="password"
              type={showPwd ? "text" : "password"}
              placeholder="••••••••"
              value={form.password} onChange={setField}
            />
            {form.password && (
              <button type="button" className="pwd-eye"
                aria-label={showPwd ? "Hide password" : "Show password"}
                onClick={() => setShowPwd(s => !s)}>
                {showPwd ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            )}
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        {errors.server && (
          <p className="notice error" role="alert" style={{ margin: 0 }}>
            <span>{errors.server}</span>
          </p>
        )}

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="auth-switch">
        Don't have an account?{" "}
        <button className="link-btn" onClick={onGoRegister}>Sign Up</button>
      </p>
    </div>
  );
}

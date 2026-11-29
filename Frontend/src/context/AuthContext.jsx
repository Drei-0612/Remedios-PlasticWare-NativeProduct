import { createContext, useContext, useState, useEffect } from "react";
import { API_BASE } from "../services/api";

const AuthContext = createContext(null);

const STORAGE_KEY = "remedios_auth";

const loadStored = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [auth,    setAuth]    = useState(null);
  const [checking, setChecking] = useState(true); // true while verifying token

  // On mount — verify any stored token with the backend
  useEffect(() => {
    const stored = loadStored();

    if (!stored?.token) {
      // No stored session — go straight to login
      setChecking(false);
      return;
    }

    // Verify the token is still valid
    fetch(`${API_BASE}/user/verify`, {
      headers: { Authorization: `Bearer ${stored.token}` },
    })
      .then((res) => {
        if (res.ok) {
          setAuth(stored); // token still valid, restore session
        } else {
          sessionStorage.removeItem(STORAGE_KEY); // expired/invalid — force login
        }
      })
      .catch(() => {
        // Backend unreachable — still clear the session so login shows
        sessionStorage.removeItem(STORAGE_KEY);
      })
      .finally(() => setChecking(false));
  }, []);

  const login = (token, user) => {
    const payload = { token, user };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setAuth(payload);
  };

  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAuth(null);
  };

  // Show a simple loading screen while verifying token
  if (checking) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <p style={{ color: '#888', fontSize: '14px' }}>Loading...</p>
    </div>
  );

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

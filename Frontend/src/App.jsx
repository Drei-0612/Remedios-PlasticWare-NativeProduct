import { useState } from "react";
import "./index.css";
import { useAuth } from "./context/AuthContext";

import Login       from "./pages/auth/Login";
import Register    from "./pages/auth/Register";
import AdminLayout from "./layouts/AdminLayout";
import ProductsTab from "./pages/admin/Inventory";

export default function App() {
  const { auth, logout } = useAuth();
  const [authView,   setAuthView]   = useState("login");
  const [adminPage,  setAdminPage]  = useState("inventory");


  if (!auth) {
    return (
      <div className="auth-layout">

        {/* Left hero panel */}
        <div className="auth-hero">
          <div className="auth-hero-brand">
            <div className="auth-hero-logo">R</div>
            <strong>Remedios</strong>
            <small>Plastic Ware &amp; Native Products</small>
          </div>

          <div className="auth-hero-body">
            <p className="auth-hero-label">REMEDIOS NATIVE &amp; PLASTIC PRODUCTS</p>
            <h1 className="auth-hero-heading">Your everyday essentials,<br />one tap away.</h1>
            <p className="auth-hero-desc">
              Shop native crafts, plastic ware and more. Sign in to browse
              products, place orders, and track deliveries.
            </p>

            <div className="auth-hero-cards">
              <div className="auth-hero-card">
                <span className="auth-hero-card-icon">🧺</span>
                <div>
                  <strong>Native Products</strong>
                  <small>Baskets, mats, and local crafts</small>
                </div>
              </div>
              <div className="auth-hero-card">
                <span className="auth-hero-card-icon">🛒</span>
                <div>
                  <strong>Easy Ordering</strong>
                  <small>Browse and order online</small>
                </div>
              </div>
              <div className="auth-hero-card">
                <span className="auth-hero-card-icon">📦</span>
                <div>
                  <strong>Order Tracking</strong>
                  <small>Track your orders in real time</small>
                </div>
              </div>
              <div className="auth-hero-card">
                <span className="auth-hero-card-icon">🏷️</span>
                <div>
                  <strong>Promotions</strong>
                  <small>Exclusive vouchers and deals</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="auth-panel">
          {authView === "login"
            ? <Login    onGoRegister={() => setAuthView("register")} />
            : <Register onGoLogin={()   => setAuthView("login")} />
          }
        </div>

      </div>
    );
  }


  if (auth.user?.role === "admin") {
    const pageMap = {
      inventory:   <ProductsTab />,
      orders:      <div style={{ padding: 40 }}><h2>Customer Orders</h2><p>Coming soon.</p></div>,
      analytics:   <div style={{ padding: 40 }}><h2>Analytics</h2><p>Coming soon.</p></div>,
      promotions:  <div style={{ padding: 40 }}><h2>Promotions</h2><p>Coming soon.</p></div>,
    };

    return (
      <AdminLayout page={adminPage} onNav={setAdminPage}>
        {pageMap[adminPage] ?? <p>Page not found.</p>}
      </AdminLayout>
    );
  }


  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h2>Welcome, {auth.user?.firstName ?? auth.user?.username}!</h2>
      <p>Role: <strong>{auth.user?.role}</strong></p>
      <button onClick={logout} style={{ marginTop: 16 }}>Logout</button>
    </div>
  );
}

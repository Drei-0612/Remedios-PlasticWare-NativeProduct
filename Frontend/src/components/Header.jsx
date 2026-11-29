import { useAuth } from '../context/AuthContext.jsx';

const Header = ({ view, onChangeView, cartCount, onOpenCart }) => {
  const { auth, logout } = useAuth();
  const name = auth?.user?.firstName ?? auth?.user?.username ?? '';

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Logo */}
        <div className="brand">
          <div className="brand-logo">LOGO</div>
          <div className="brand-text">
            <div className="brand-name">Remedios</div>
            <div className="brand-tag">Plastic Ware &amp; Native Products</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="header-nav">
          <button
            type="button"
            className={`nav-tab ${view === 'shop' ? 'active' : ''}`}
            onClick={() => onChangeView('shop')}
          >
            Shop
          </button>
          <button
            type="button"
            className={`nav-tab ${view === 'orders' ? 'active' : ''}`}
            onClick={() => onChangeView('orders')}
          >
            My Orders
          </button>
        </nav>

        {/* Right side: Cart + user greeting + logout */}
        <div className="header-right">
          <button type="button" className="cart-shortcut" onClick={onOpenCart}>
            🛒 Cart ({cartCount})
          </button>

          {name && (
            <span className="header-username">👤 {name}</span>
          )}

          <button type="button" className="header-logout-btn" onClick={logout}>
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

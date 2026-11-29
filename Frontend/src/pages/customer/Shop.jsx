import ProductGrid from '../../components/ProductGrid.jsx';
import CartPanel from '../../components/CartPanel.jsx';
import PromoStrip from '../../components/PromoStrip.jsx';

const Shop = ({
  products, loaded, promotions, search, onSearch, category, onCategory,
  cart, cartLines, totals, voucher, actions, cartRef,
}) => {
  const categories = [...new Set(products.map((p) => p.category))].sort();

  return (
    <>
      {/* Hero banner */}
      <div className="hero">
        <div className="hero-text">
          <div className="hero-title">
            Useful for every home.
            <strong>Made for every day living</strong>
          </div>
        </div>
        <div className="hero-img-wrap">
          <div className="hero-img-placeholder">🧺</div>
        </div>
      </div>

      <div className="shop-layout">
        <div className="catalog-area">
          <PromoStrip promotions={promotions} products={products} />

          {/* Toolbar: heading + category chips + search */}
          <div className="shop-toolbar">
            <div className="shop-toolbar-left">
              <span className="shop-heading">Shop our products</span>
              <button
                type="button"
                className={`chip ${!category ? 'active' : ''}`}
                onClick={() => onCategory('')}
              >
                All Products
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${category === c ? 'active' : ''}`}
                  onClick={() => onCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="search"
                className="text-input search-input"
                placeholder="Search products..."
                value={search}
                onChange={(e) => onSearch(e.target.value)}
              />
            </div>
          </div>

          <ProductGrid
            products={products}
            loaded={loaded}
            search={search}
            category={category}
            promotions={promotions}
            cart={cart}
            onAdd={actions.addToCart}
          />
        </div>

        <CartPanel
          panelRef={cartRef}
          lines={cartLines}
          totals={totals}
          voucher={voucher}
          onApplyVoucher={actions.applyVoucher}
          onRemoveVoucher={actions.removeVoucher}
          onChangeQty={actions.changeQty}
          onRemove={actions.removeFromCart}
          onClear={actions.clearCart}
          onCheckout={actions.openCheckout}
        />
      </div>
    </>
  );
};

export default Shop;

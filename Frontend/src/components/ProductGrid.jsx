import { formatPeso } from '../utils/format.js';
import { bestAutoDeal } from '../utils/promo.js';

const ProductGrid = ({ products, loaded, search, category, promotions, cart, onAdd }) => {
  const term = search.trim().toLowerCase();
  const matches = products.filter(
    (p) => (!term || p.name.toLowerCase().includes(term)) && (!category || p.category === category)
  );

  if (!loaded) {
    return <div className="product-grid"><div className="empty-box">Loading products...</div></div>;
  }
  if (products.length === 0) {
    return <div className="product-grid"><div className="empty-box">No products are on sale right now.</div></div>;
  }
  if (matches.length === 0) {
    return <div className="product-grid"><div className="empty-box">No products found.</div></div>;
  }

  return (
    <div className="product-grid">
      {matches.map((product) => {
        const inCart = cart.find((item) => item.productId === product.id);
        const inCartQty = inCart ? inCart.quantity : 0;
        const outOfStock = product.stock - inCartQty <= 0;
        const deal = bestAutoDeal(product, promotions);

        let buttonText = 'Add to Cart';
        if (outOfStock) {
          buttonText = product.stock === 0 ? 'Out of Stock' : `Max in Cart (${inCartQty})`;
        } else if (inCartQty > 0) {
          buttonText = `Add More (${inCartQty} in cart)`;
        }

        return (
          <article className="product-card" key={product.id}>
            <div className="product-photo-wrap">
              {product.image ? (
                <img src={product.image} alt={product.name} className="product-photo" />
              ) : (
                <span className="product-initial">{product.name[0]?.toUpperCase()}</span>
              )}
              {deal && <span className="deal-badge">{deal.label}</span>}
            </div>
            <div className="product-body">
              <h3 className="product-title">{product.name}</h3>
              <div className="product-category">{product.category}</div>
              {product.description && <p className="product-desc">{product.description}</p>}
              <div className="product-meta">
                <span className="product-price mono">
                  {deal ? (
                    <>
                      <s className="price-old">{formatPeso(product.price)}</s> {formatPeso(deal.salePrice)}
                    </>
                  ) : (
                    formatPeso(product.price)
                  )}
                </span>
                <span className={`product-stock ${product.stock === 0 ? 'out' : ''}`}>
                  {product.stock === 0 ? 'Out of stock' : `${product.stock} available`}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-full add-to-cart-btn"
                disabled={outOfStock}
                onClick={() => onAdd(product)}
              >
                {buttonText}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default ProductGrid;

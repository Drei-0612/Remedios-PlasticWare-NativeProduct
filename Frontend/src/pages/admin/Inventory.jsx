import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { API_BASE, NETWORK_ERROR, apiFetch } from "../../services/api";
import { fmtPrice } from "../../constants/format";
import { getStockStatus } from "../../constants/stockStatus";

const INV_URL = `${API_BASE}/inventory`;

const CATEGORIES = [
  "Plasticware",
  "Native Products",
  "Baskets",
  "Bags",
  "Home Decor",
  "Kitchen",
  "Others",
];

function Notice({ notice, onClose }) {
  if (!notice) return null;
  return (
    <div className={`notice ${notice.type}`}>
      <span>{notice.text}</span>
      <button onClick={onClose}>×</button>
    </div>
  );
}

function StatusBadge({ stock, reorderLevel }) {
  const { label, className } = getStockStatus(stock, reorderLevel);
  return <span className={className}>{label}</span>;
}


const emptyForm = {
  product_name: "", category: "Plasticware",
  description: "", price: "", stock_quantity: "", reorder_level: "10",
};

function ProductModal({ product, ownerId, onSave, onClose }) {
  const isEdit = Boolean(product);
  const [form, setForm] = useState(
    isEdit
      ? {
          product_name:  product.product_name,
          category:      product.category,
          description:   product.description ?? "",
          price:         product.price,
          reorder_level: product.reorder_level,
        }
      : { ...emptyForm }
  );
  const [imageData,  setImageData]  = useState(product?.image ?? null);
  const [imageError, setImageError] = useState("");
  const [error,      setError]      = useState("");
  const [saving,     setSaving]     = useState(false);

  const setField = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

 
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageError("");
    const reader = new FileReader();
    reader.onload = () => setImageData(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    const url    = isEdit ? `${INV_URL}/${product.product_id}` : INV_URL;
    const method = isEdit ? "PUT" : "POST";
    try {
      await apiFetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, owner_id: ownerId, image: imageData }),
      });
      
      onSave(isEdit ? "Product updated successfully." : "Product added successfully.");
    } catch (e) {
      setError(e instanceof TypeError ? NETWORK_ERROR : e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal inv-modal">
        <div className="modal-head">
          <h2>{isEdit ? "Edit Product" : "Add Product"}</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} className="inv-modal-form">

          {/* Product name — required */}
          <div className="inv-field">
            <label htmlFor="product_name">Product Name</label>
            <input
              id="product_name" name="product_name"
              placeholder="e.g. Native Hat"
              value={form.product_name}
              onChange={setField} required
            />
          </div>

          {/* Category — toggle button group */}
          <div className="inv-field">
            <label>Category</label>
            <div className="inv-toggle-group">
              {CATEGORIES.map((c) => (
                <button
                  key={c} type="button"
                  className={`inv-toggle${form.category === c ? " active" : ""}`}
                  onClick={() => setForm((prev) => ({ ...prev, category: c }))}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Description — optional */}
          <div className="inv-field">
            <label htmlFor="description">
              Description <span className="inv-optional">(optional)</span>
            </label>
            <input
              id="description" name="description"
              placeholder="Short product description"
              value={form.description}
              onChange={setField}
            />
          </div>

          {/* Price and low-stock level side by side */}
          <div className="inv-field-row">
            <div className="inv-field">
              <label htmlFor="price">Price (₱)</label>
              <input
                id="price" name="price" type="number"
                min="0" step="0.01" placeholder="e.g. 180.00"
                value={form.price} onChange={setField} required
              />
            </div>
            <div className="inv-field">
              <label htmlFor="reorder_level">Low-Stock Level</label>
              <input
                id="reorder_level" name="reorder_level" type="number"
                min="0" step="1" placeholder="e.g. 10"
                value={form.reorder_level} onChange={setField} required
              />
            </div>
          </div>

          {/* Starting stock — Add mode only. After creation, stock changes
              are recorded through the Stock Movement form (2.2.1). */}
          {!isEdit && (
            <div className="inv-field">
              <label htmlFor="stock_quantity">Starting Stock</label>
              <input
                id="stock_quantity" name="stock_quantity" type="number"
                min="0" step="1" placeholder="e.g. 20"
                value={form.stock_quantity} onChange={setField} required
              />
              <small className="inv-hint">
                Stock changes after creation go through Stock Movement.
              </small>
            </div>
          )}

          {/* Product photo — optional */}
          <div className="inv-field">
            <label>
              Product Photo <span className="inv-optional">(optional)</span>
            </label>
            <div className="inv-img-preview">
              {imageData
                ? <img src={imageData} alt="Product preview" />
                : (
                  <div className="inv-img-empty">
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40">
                      <rect x="4" y="8" width="40" height="32" rx="4"/>
                      <circle cx="16" cy="20" r="4"/>
                      <path d="M4 36l10-10 8 8 6-6 10 10"/>
                    </svg>
                    <span>No photo yet</span>
                  </div>
                )
              }
            </div>
            <div className="inv-img-actions">
              <label className="inv-upload-btn">
                {imageData ? "Change Photo" : "Upload Photo"}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                />
              </label>
              {imageData && (
                <button
                  type="button"
                  className="inv-btn-cancel"
                  onClick={() => { setImageData(null); setImageError(""); }}
                >
                  Remove
                </button>
              )}
            </div>
            {imageError && <small className="inv-img-error">{imageError}</small>}
            <small className="inv-hint">JPG, PNG, WEBP — any size</small>
          </div>

          {/* Validation error message */}
          {error && (
            <p className="notice error form-error" role="alert">
              <span>{error}</span>
            </p>
          )}

          {/* Cancel and Submit */}
          <div className="inv-modal-footer">
            <button type="button" className="inv-btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="inv-btn-save" disabled={saving}>
              {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


function DeleteModal({ product, onConfirm, onClose }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await onConfirm();
    setDeleting(false);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal" style={{ maxWidth: 420 }}>
        <div className="modal-head">
          <h2>Delete Product</h2>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>
        <p style={{ margin: "0 0 20px", fontSize: "0.95rem" }}>
          Are you sure you want to delete{" "}
          <strong>"{product.product_name}"</strong>? This action cannot be undone.
        </p>
        <div className="inv-modal-footer">
          <button type="button" className="inv-btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="inv-btn-delete"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Delete Product"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductsTab() {
  const { auth }  = useAuth();
  const ownerId   = auth?.user?.id ?? 1;

  const [products,  setProducts]  = useState([]);
  const [modal,     setModal]     = useState(null); // null | { mode: "add"/"edit"/"delete", product? }
  const [search,    setSearch]    = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [notice,    setNotice]    = useState(null);
  const [loading,   setLoading]   = useState(true);

  const showNotice = (type, text) => {
    setNotice({ type, text });
    if (type === "success") setTimeout(() => setNotice(null), 4000);
  };
  const showError = (e) =>
    showNotice("error", e instanceof TypeError ? NETWORK_ERROR : e.message);

  const loadProducts = () => {
    apiFetch(INV_URL)
      .then(setProducts)
      .catch(showError)
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadProducts(); }, []);

  const handleSave = (msg) => {
    setModal(null);
    showNotice("success", msg);
    loadProducts();
  };

  const handleDelete = async () => {
    try {
      await apiFetch(`${INV_URL}/${modal.product.product_id}`, { method: "DELETE" });
      setModal(null);
      showNotice("success", `"${modal.product.product_name}" deleted.`);
      loadProducts();
    } catch (e) { showError(e); }
  };

  const usedCats = [...new Set(products.map((p) => p.category))].sort();
  const visible  = products.filter((p) => {
    const matchSearch = `${p.product_name} ${p.category}`
      .toLowerCase().includes(search.toLowerCase());
    const matchCat = !catFilter || p.category === catFilter;
    return matchSearch && matchCat;
  });

  return (
    <>
      {/* Page header with search box and Add Product button */}
      <section id="headerContainer">
        <h1>Inventory</h1>
        <small>Manage your product catalogue</small>
        <div className="toolbar">
          <input
            type="search"
            placeholder="Search by name or category…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="inv-add-btn" onClick={() => setModal({ mode: "add" })}>
            + Add Product
          </button>
        </div>
      </section>

      {/* Success / error notice */}
      <Notice notice={notice} onClose={() => setNotice(null)} />

      {/* Category filter chips */}
      <div className="chips">
        <button
          className={`chip${!catFilter ? " active" : ""}`}
          onClick={() => setCatFilter("")}
        >All</button>
        {usedCats.map((c) => (
          <button
            key={c}
            className={`chip${catFilter === c ? " active" : ""}`}
            onClick={() => setCatFilter(c)}
          >{c}</button>
        ))}
      </div>

      {/* Product table */}
      <section id="listContainer">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Reorder At</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={8} className="empty">Loading…</td></tr>
            )}
            {!loading && visible.length === 0 && (
              <tr><td colSpan={8} className="empty">No products found.</td></tr>
            )}
            {visible.map((p) => (
              <tr key={p.product_id} className="list-item">
                <td><strong>PRD-{String(p.product_id).padStart(3, "0")}</strong></td>
                <td>
                  <strong>{p.product_name}</strong>
                  {p.description && (
                    <><br /><small className="muted">{p.description}</small></>
                  )}
                </td>
                <td>{p.category}</td>
                <td>{fmtPrice(p.price)}</td>
                <td>{p.stock_quantity}</td>
                <td>{p.reorder_level}</td>
                <td>
                  <StatusBadge stock={p.stock_quantity} reorderLevel={p.reorder_level} />
                </td>
                <td className="actions">
                  <button onClick={() => setModal({ mode: "edit", product: p })}>
                    Edit
                  </button>
                  <button
                    className="danger"
                    onClick={() => setModal({ mode: "delete", product: p })}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Add / Edit modal */}
      {(modal?.mode === "add" || modal?.mode === "edit") && (
        <ProductModal
          product={modal.mode === "edit" ? modal.product : null}
          ownerId={ownerId}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Delete confirmation modal */}
      {modal?.mode === "delete" && (
        <DeleteModal
          product={modal.product}
          onConfirm={handleDelete}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

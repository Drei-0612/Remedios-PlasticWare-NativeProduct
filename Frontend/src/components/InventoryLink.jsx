export default function InventoryLink({ onNavigate }) {
  return (
    <section className="analytics-card analytics-inventory">
      <div>
        <p className="analytics-eyebrow">3.2 Product Analytics</p>
        <h2>3.2.1 Inventory management</h2>
        <p>Search, filter, sort, paginate, and update product stock and status.</p>
      </div>
      <button
        type="button"
        onClick={() => onNavigate?.("inventory")}
        aria-label="Open Inventory"
      >
        Open Inventory
      </button>
    </section>
  );
}

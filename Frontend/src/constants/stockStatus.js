export const getStockStatus = (stock, reorderLevel) => {
  if (stock === 0)              return { label: "Out of Stock", className: "badge badge-out" };
  if (stock <= reorderLevel)    return { label: "Low Stock",    className: "badge badge-low" };
  return                               { label: "In Stock",     className: "badge badge-ok"  };
};

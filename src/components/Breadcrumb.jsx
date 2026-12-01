export default function Breadcrumb({ filters, onNavigate }) {
  const items = [
    { label: 'All Products', level: 'root', active: !filters.category },
  ];

  if (filters.category) {
    items.push({
      label: filters.category.name,
      level: 'category',
      active: !filters.subcategory,
    });
  }

  if (filters.subcategory) {
    items.push({
      label: filters.subcategory.name,
      level: 'subcategory',
      active: !filters.brand,
    });
  }

  if (filters.brand) {
    items.push({
      label: filters.brand.name,
      level: 'brand',
      active: true,
    });
  }

  return (
    <nav
      aria-label="breadcrumb"
      className="product-breadcrumb flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-xs"
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.level} className="flex items-center gap-2">
            {index > 0 && (
              <span className="text-slate-400" aria-hidden="true">
                /
              </span>
            )}
            {item.active ? (
              <span className="font-semibold text-indigo-600" aria-current="page">
                {item.label}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate(item.level)}
                className="font-medium text-slate-600 transition hover:text-indigo-600 hover:underline cursor-pointer"
              >
                {item.label}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

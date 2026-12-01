const SELECT_FIELDS = [
  {
    key: 'category',
    name: 'category',
    label: 'Main Category',
    placeholder: 'Select Category',
  },
  {
    key: 'subcategory',
    name: 'subcategory',
    label: 'Sub-Category',
    placeholder: 'Select Sub-Category',
  },
  {
    key: 'brand',
    name: 'brand',
    label: 'Brand',
    placeholder: 'Select Brand',
  },
];

export default function FilterBar({
  categories,
  subCategories,
  brands,
  filters,
  onFilterChange,
  onReset,
}) {
  const optionsByKey = {
    category: categories,
    subcategory: subCategories,
    brand: brands,
  };

  const disabledByKey = {
    category: false,
    subcategory: !filters.category,
    brand: !filters.subcategory,
  };

  const hasActiveFilters = Boolean(
    filters.category || filters.subcategory || filters.brand
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        {SELECT_FIELDS.map(({ key, name, label, placeholder }) => {
          const options = optionsByKey[key];
          const isDisabled = disabledByKey[key];
          const value = filters[key]?.id || '';

          return (
            <div key={key} className="flex flex-col gap-1.5">
              <label
                htmlFor={`filter-${name}`}
                className="text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                {label}
              </label>
              <select
                id={`filter-${name}`}
                name={name}
                value={value}
                disabled={isDisabled}
                onChange={(e) => onFilterChange(key, e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-xs transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
              >
                <option value="">{placeholder}</option>
                {options.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          );
        })}

        <div className="flex items-end">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilters}
            className="w-full rounded-lg border border-slate-300 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800 focus:ring-2 focus:ring-slate-900/20 focus:outline-none disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      </div>
    </div>
  );
}

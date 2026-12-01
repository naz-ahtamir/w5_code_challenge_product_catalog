const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export default function ProductGrid({ products }) {
  return (
    <section
      aria-label="Product Catalog"
      className="space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Products
        </h2>
        <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-medium text-slate-700">
          {products.length} {products.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            No products match the selected filter combination.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
                    {product.categoryName}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {product.subCategoryName}
                  </span>
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {product.brandName}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  {product.name}
                </h3>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3">
                <p className="text-base font-bold text-slate-900">
                  {currencyFormatter.format(product.price)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

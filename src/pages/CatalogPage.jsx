import { useLoaderData, useSearchParams } from 'react-router-dom';
import FilterBar from '../components/FilterBar';
import Breadcrumb from '../components/Breadcrumb';
import ProductGrid from '../components/ProductGrid';

export default function CatalogPage() {
  const { categories, subCategories, brands, products, filters } =
    useLoaderData();
  const [, setSearchParams] = useSearchParams();

  const handleFilterChange = (level, value) => {
    const nextParams = {};

    if (level === 'category') {
      if (value) nextParams.category = value;
    } else if (level === 'subcategory') {
      if (filters.category) nextParams.category = filters.category.id;
      if (value) nextParams.subcategory = value;
    } else if (level === 'brand') {
      if (filters.category) nextParams.category = filters.category.id;
      if (filters.subcategory) nextParams.subcategory = filters.subcategory.id;
      if (value) nextParams.brand = value;
    }

    setSearchParams(nextParams);
  };

  const handleBreadcrumbNavigate = (level) => {
    if (level === 'root') {
      setSearchParams({});
    } else if (level === 'category' && filters.category) {
      setSearchParams({ category: filters.category.id });
    } else if (
      level === 'subcategory' &&
      filters.category &&
      filters.subcategory
    ) {
      setSearchParams({
        category: filters.category.id,
        subcategory: filters.subcategory.id,
      });
    }
  };

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Product Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Browse products using cascading category, sub-category, and brand
            filters.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <FilterBar
          categories={categories}
          subCategories={subCategories}
          brands={brands}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        <Breadcrumb filters={filters} onNavigate={handleBreadcrumbNavigate} />

        <ProductGrid products={products} />
      </main>
    </div>
  );
}

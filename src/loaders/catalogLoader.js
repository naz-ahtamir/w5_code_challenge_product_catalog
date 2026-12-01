import { catalogData } from '../data/catalogData.js';

/**
 * Simulates asynchronous data fetching from an API or JSON source.
 */
async function fetchCatalogData() {
  return Promise.resolve(catalogData);
}

/**
 * React Router Data API loader for the product catalog page.
 * Reads URL search parameters (`category`, `subcategory`, `brand`),
 * enforces cascading parent-child validity, and returns filtered options & products.
 */
export async function catalogLoader({ request }) {
  const data = await fetchCatalogData();
  const url = new URL(request.url);

  const categoryParam = url.searchParams.get('category') || '';
  const subCategoryParam = url.searchParams.get('subcategory') || '';
  const brandParam = url.searchParams.get('brand') || '';

  const categoryMap = new Map(data.categories.map((c) => [c.id, c]));
  const subCategoryMap = new Map(data.subCategories.map((s) => [s.id, s]));
  const brandMap = new Map(data.brands.map((b) => [b.id, b]));

  const selectedCategory = categoryMap.get(categoryParam) || null;

  const availableSubCategories = selectedCategory
    ? data.subCategories.filter((s) => s.categoryId === selectedCategory.id)
    : [];

  const selectedSubCategory =
    availableSubCategories.find((s) => s.id === subCategoryParam) || null;

  const availableBrands = selectedSubCategory
    ? data.brands.filter((b) => b.subCategoryId === selectedSubCategory.id)
    : [];

  const selectedBrand =
    availableBrands.find((b) => b.id === brandParam) || null;

  const enrichedProducts = data.products.map((product) => {
    const brand = brandMap.get(product.brandId);
    const subCategory = brand ? subCategoryMap.get(brand.subCategoryId) : null;
    const category = subCategory ? categoryMap.get(subCategory.categoryId) : null;

    return {
      ...product,
      brandId: brand?.id || '',
      brandName: brand?.name || '',
      subCategoryId: subCategory?.id || '',
      subCategoryName: subCategory?.name || '',
      categoryId: category?.id || '',
      categoryName: category?.name || '',
    };
  });

  const filteredProducts = enrichedProducts.filter((product) => {
    if (selectedBrand) return product.brandId === selectedBrand.id;
    if (selectedSubCategory) return product.subCategoryId === selectedSubCategory.id;
    if (selectedCategory) return product.categoryId === selectedCategory.id;
    return true;
  });

  return {
    categories: data.categories,
    subCategories: availableSubCategories,
    brands: availableBrands,
    products: filteredProducts,
    filters: {
      category: selectedCategory,
      subcategory: selectedSubCategory,
      brand: selectedBrand,
    },
  };
}

const BASE_URL = 'https://dummyjson.com/products';
const GADGET_CATEGORIES = ['smartphones', 'laptops', 'tablets', 'mobile-accessories'];

const getFetchOptions = (options = {}) => ({
  headers: {
    'Accept': 'application/json',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
  },
  ...options
});

export async function getAllProducts(options = {}) {
  try {
    // Fetch all gadget categories in parallel for better performance and completeness
    const categoryPromises = GADGET_CATEGORIES.map(category => getProductsByCategory(category, options));
    const results = await Promise.all(categoryPromises);
    
    // Flatten the array of arrays into a single list of products
    return results.flat();
  } catch (error) {
    console.error('Error in getAllProducts:', error);
    throw error;
  }
}

export async function getProductById(id, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, getFetchOptions(options));
    if (!res.ok) {
      console.error(`API Error: ${res.status} ${res.statusText}`);
      throw new Error(`Failed to fetch product ${id}: ${res.status}`);
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Fetch error in getProductById(${id}):`, error);
    throw error;
  }
}

export async function getProductsByCategory(category, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}/category/${category}`, getFetchOptions(options));
    if (!res.ok) {
      console.error(`API Error: ${res.status} ${res.statusText}`);
      throw new Error(`Failed to fetch products for category ${category}: ${res.status}`);
    }
    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error(`Fetch error in getProductsByCategory(${category}):`, error);
    throw error;
  }
}

export async function getAllCategories() {
  // We only return the gadget categories defined for this store
  return GADGET_CATEGORIES;
}

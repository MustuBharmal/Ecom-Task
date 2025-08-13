import { useState, useMemo, useEffect } from 'react';
import type { Product, Category, User } from './types';
import { productsApi, categoriesApi, usersApi, ApiError } from './services/api';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import UserList from './components/UserList';
import Pagination from './components/Pagination';
import "./App.css";

function App() {
  const [currentView, setCurrentView] = useState<'products' | 'users'>('products');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [userCurrentPage, setUserCurrentPage] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const itemsPerPage = 8;

  // Fetch products, categories, and users on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch products, categories, and users in parallel
        const [productsData, categoriesData, usersData] = await Promise.all([
          productsApi.getAll(),
          categoriesApi.getAll(),
          usersApi.getAll()
        ]);
        
        setProducts(productsData);
        setCategories(categoriesData);
        setUsers(usersData);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Failed to fetch data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categoryNames = useMemo(() => {
    return categories.map(category => category.name).sort();
  }, [categories]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '' || product.category.name === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const paginatedUsers = useMemo(() => {
    const startIndex = (userCurrentPage - 1) * itemsPerPage;
    return users.slice(startIndex, startIndex + itemsPerPage);
  }, [users, userCurrentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const totalUserPages = Math.ceil(users.length / itemsPerPage);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setCurrentView('products');
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUserPageChange = (page: number) => {
    setUserCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedProduct) {
    return (
      <div className="min-h-screen bg-gray-50">
        <ProductDetail 
          product={selectedProduct} 
          onBack={handleBackToProducts} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        categories={categoryNames}
      />
      
      <Navigation 
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'products' ? (
          <>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <div className="flex">
                  <div className="text-red-800">
                    <h3 className="text-sm font-medium">Error loading products</h3>
                    <p className="text-sm mt-1">{error}</p>
                    <button
                      onClick={() => window.location.reload()}
                      className="text-sm text-red-600 hover:text-red-500 mt-2 underline"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory || 'All Products'}
              </h2>
              <p className="text-gray-600 mt-1">
                {loading ? 'Loading...' : `${filteredProducts.length} products found`}
                {searchTerm && ` for "${searchTerm}"`}
              </p>
            </div>

            <ProductGrid 
              products={paginatedProducts}
              onProductClick={handleProductClick}
              loading={loading}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <UserList 
            users={paginatedUsers}
            allUsers={users}
            onBack={handleBackToProducts}
            currentPage={userCurrentPage}
            totalPages={totalUserPages}
            onPageChange={handleUserPageChange}
          />
        )}
      </main>
    </div>
  );
}

export default App;

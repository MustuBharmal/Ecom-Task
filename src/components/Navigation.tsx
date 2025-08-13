interface NavigationProps {
  currentView: 'products' | 'users';
  onViewChange: (view: 'products' | 'users') => void;
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  return (
    <nav className="bg-gray-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          <button
            onClick={() => onViewChange('products')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              currentView === 'products'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => onViewChange('users')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              currentView === 'users'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Users
          </button>
        </div>
      </div>
    </nav>
  );
}
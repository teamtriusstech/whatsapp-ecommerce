
import React, { useState } from 'react';
import { SEED_PRODUCTS, dbService } from './services/db';
import { ProductCard } from './components/ProductCard';
import { AdminDashboard } from './components/AdminDashboard';

const App: React.FC = () => {
  const [view, setView] = useState<'shop' | 'admin'>('shop');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleOrderProcessed = () => {
    // Simply to force a re-render or notification if needed
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setView('shop')}
          >
            <div className="bg-green-600 p-1.5 rounded-lg">
              <i className="fas fa-shopping-bag text-white"></i>
            </div>
            <span className="font-bold text-xl tracking-tight">Mini<span className="text-green-600">Catalog</span></span>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setView('shop')}
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                view === 'shop' ? 'bg-green-50 text-green-700' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Catalog
            </button>
            <button 
              onClick={() => setView('admin')}
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                view === 'admin' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Admin
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-grow">
        {view === 'shop' ? (
          <div className="max-w-6xl mx-auto p-4 md:p-8">
            <header className="mb-10">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Products</h1>
              <p className="text-gray-500">Fast delivery via WhatsApp orders. Safe and secure.</p>
            </header>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {SEED_PRODUCTS.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onOrderProcessed={handleOrderProcessed}
                />
              ))}
            </div>
          </div>
        ) : (
          <AdminDashboard key={refreshTrigger} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 py-8 text-center text-gray-500 text-sm">
        <div className="max-w-6xl mx-auto px-4">
          <p>© {new Date().getFullYear()} MiniCatalog Pro. Built for minimalist e-commerce.</p>
          <p className="mt-2 text-xs">This demo uses browser LocalStorage as an SQLite simulator.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

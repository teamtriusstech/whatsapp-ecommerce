
import React from 'react';
import { Product } from '../types';
import { dbService } from '../services/db';

interface ProductCardProps {
  product: Product;
  onOrderProcessed: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOrderProcessed }) => {
  const handleOrder = async () => {
    // 1. Log the lead in our "database"
    dbService.createOrder(product.name, product.price);
    
    // 2. Trigger UI update if necessary (e.g. refreshing admin view)
    onOrderProcessed();

    // 3. Redirect to WhatsApp
    const link = dbService.getWhatsAppLink(product.name, product.price);
    window.open(link, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-800">{product.name}</h3>
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-bold">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
        <button 
          onClick={handleOrder}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <i className="fab fa-whatsapp text-lg"></i>
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
};

import { useState } from 'react';
import type { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export default function ProductDetail({ product, onBack }: ProductDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={onBack}
        className="flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
            <img
              src={product.images[selectedImageIndex] || '/placeholder-image.jpg'}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <div 
                  key={index} 
                  className={`aspect-square overflow-hidden rounded-lg bg-gray-100 cursor-pointer transition-all duration-200 ${
                    selectedImageIndex === index 
                      ? 'ring-2 ring-blue-500 ring-offset-2' 
                      : 'hover:opacity-80'
                  }`}
                  onClick={() => handleImageClick(index)}
                >
                  <img
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {product.category.name}
            </span>
          </div>

          <div className="text-4xl font-bold text-blue-600 mb-6">
            ${product.price.toFixed(2)}
          </div>

          <div className="prose prose-gray max-w-none mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Add to Cart
            </button>
            <button className="flex-1 bg-gray-100 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors font-semibold">
              Add to Wishlist
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Product ID:</span>
                <span className="ml-2 font-mono">#{product.id}</span>
              </div>
              <div>
                <span className="text-gray-500">Category:</span>
                <span className="ml-2">{product.category.name}</span>
              </div>
              <div>
                <span className="text-gray-500">Availability:</span>
                <span className="ml-2 text-green-600 font-medium">In Stock</span>
              </div>
              <div>
                <span className="text-gray-500">Shipping:</span>
                <span className="ml-2">Free Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
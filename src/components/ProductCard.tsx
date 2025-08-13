import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-transform duration-200 hover:scale-105 hover:shadow-lg"
      onClick={() => onClick(product)}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={product.images[0] || '/placeholder-image.jpg'}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{product.title}</h3>
          <span className="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded-full whitespace-nowrap ml-2">
            {product.category.name}
          </span>
        </div>
        <p className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</p>
        <p className="text-gray-600 text-sm mt-2 line-clamp-2">{product.description}</p>
      </div>
    </div>
  );
}
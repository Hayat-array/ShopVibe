import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const ProductGrid = ({ products, onAddToCart }: ProductGridProps) => {
  const [animatedProducts, setAnimatedProducts] = useState<string[]>([]);

  useEffect(() => {
    // Stagger animation for products
    const timeouts: NodeJS.Timeout[] = [];
    products.forEach((product, index) => {
      const timeout = setTimeout(() => {
        setAnimatedProducts(prev => [...prev, product.id]);
      }, index * 100);
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [products]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product, index) => {
        const isAnimated = animatedProducts.includes(product.id);
        
        return (
          <div
            key={product.id}
            className={cn(
              'transform transition-all duration-500 ease-out',
              isAnimated
                ? 'translate-y-0 opacity-100 scale-100'
                : 'translate-y-8 opacity-0 scale-95'
            )}
            style={{
              transitionDelay: `${index * 50}ms`,
            }}
          >
            <ProductCard
              product={product}
              onAddToCart={onAddToCart}
            />
          </div>
        );
      })}
    </div>
  );
};
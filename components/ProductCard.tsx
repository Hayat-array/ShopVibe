import { Product } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    onAddToCart(product);
    setIsAdding(false);
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:rotate-1 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <CardContent className="p-4 relative z-10">
        <div className="aspect-square mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={cn(
              'absolute top-2 right-2 p-2 rounded-full transition-all duration-300',
              'bg-white/80 backdrop-blur-sm hover:bg-white',
              'transform hover:scale-110'
            )}
          >
            <Heart
              className={cn(
                'w-4 h-4 transition-colors duration-200',
                isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'
              )}
            />
          </button>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge 
              variant="secondary" 
              className="text-xs bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 hover:from-purple-200 hover:to-blue-200 transition-colors duration-200"
            >
              {product.category}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-gray-600">{product.rating}</span>
            </div>
          </div>
          
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-purple-700 transition-colors duration-200">
            {product.name}
          </h3>
          
          <p className="text-gray-600 text-sm line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              ${product.price.toFixed(2)}
            </span>
            {!product.inStock && (
              <Badge variant="destructive" className="animate-pulse">
                Out of Stock
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 relative z-10">
        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock || isAdding}
          className={cn(
            'w-full bg-gradient-to-r from-purple-600 to-blue-600',
            'hover:from-purple-700 hover:to-blue-700',
            'transform transition-all duration-300 hover:scale-105',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            isAdding && 'animate-pulse'
          )}
        >
          <ShoppingCart className={cn(
            'w-4 h-4 mr-2 transition-transform duration-200',
            isAdding && 'animate-bounce'
          )} />
          {isAdding ? 'Adding...' : 'Add to Cart'}
        </Button>
      </CardFooter>
    </Card>
  );
};
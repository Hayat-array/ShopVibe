import { useState, useMemo } from 'react';
import { products, categories } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { Header } from './Header';
import { ProductGrid } from './ProductGrid';
import { CategoryFilter } from './CategoryFilter';
import { CheckoutDialog } from './CheckoutDialog';
import { toast } from '@/components/ui/use-toast';
import { Product } from '@/types';

const AppLayout = () => {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on category and search
  const filteredProducts = useMemo(() => {
    let filtered = products;
    
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [selectedCategory, searchQuery]);

  // Calculate product counts per category
  const productCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    
    categories.forEach(category => {
      if (category === 'All') {
        counts[category] = products.length;
      } else {
        counts[category] = products.filter(p => p.category === category).length;
      }
    });
    
    return counts;
  }, []);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({ title: 'Cart is empty', description: 'Add some items to your cart first' });
      return;
    }
    setCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    clearCart();
    toast({ 
      title: 'Order placed successfully!', 
      description: 'Thank you for your purchase. You will receive a confirmation email shortly.' 
    });
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast({
      title: 'Added to cart!',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <Header
        cart={cart}
        total={total}
        itemCount={itemCount}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent animate-pulse">
            Featured Products
          </h2>
          <p className="text-gray-600 text-lg">Discover our amazing collection of premium products</p>
        </div>
        
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          productCounts={productCounts}
        />
        
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>
        
        <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </main>
      
      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        cart={cart}
        total={total}
        onOrderComplete={handleOrderComplete}
      />
    </div>
  );
};

export default AppLayout;
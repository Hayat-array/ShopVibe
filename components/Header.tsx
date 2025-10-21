import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Heart } from 'lucide-react';
import { CartSheet } from './CartSheet';
import { AuthDialog } from './AuthDialog';
import { UserMenu } from './UserMenu';
import { UserSettingsDialog } from './UserSettingsDialog';
import { CartItem } from '@/types';
import { useAppContext } from '@/contexts/AppContext';

interface HeaderProps {
  cart: CartItem[];
  total: number;
  itemCount: number;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Header = ({
  cart,
  total,
  itemCount,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  searchQuery,
  onSearchChange,
}: HeaderProps) => {
  const { user, login, signup, logout, updateProfile, addPaymentMethod } = useAppContext();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleSettings = () => {
    setSettingsOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 animate-slide-down">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 cursor-pointer">
              ShopVibe
            </h1>
          </div>
          
          <div className="flex-1 max-w-md mx-8">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-purple-500 transition-colors" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 bg-gray-50 border-0 focus:bg-white transition-all duration-200 focus:ring-2 focus:ring-purple-200"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform duration-200">
              <Heart className="w-4 h-4" />
            </Button>
            {user ? (
              <UserMenu user={user} onLogout={logout} onSettings={handleSettings} />
            ) : (
              <AuthDialog onLogin={login} onSignup={signup} />
            )}
            <CartSheet
              cart={cart}
              total={total}
              itemCount={itemCount}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveItem={onRemoveItem}
              onCheckout={onCheckout}
            />
          </div>
        </div>
      </header>
      
      <UserSettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        user={user}
        onUpdateProfile={updateProfile}
        onAddPaymentMethod={addPaymentMethod}
      />
    </>
  );
};
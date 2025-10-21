import React, { createContext, useContext, useState } from 'react';
import { CartItem, Product } from '@/types';
import { toast } from '@/components/ui/use-toast';

interface User {
  name: string;
  email: string;
}

interface PaymentMethod {
  type: 'upi' | 'card';
  value: string;
}

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (email: string, password: string, name: string) => void;
  logout: () => void;
  updateProfile: (name: string, email: string) => void;
  paymentMethods: PaymentMethod[];
  addPaymentMethod: (method: PaymentMethod) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: Date.now().toString(), product, quantity: 1 }];
    });
    toast({ title: 'Added to cart', description: `${product.name} added to cart` });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
    toast({ title: 'Removed from cart' });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(item => item.id === itemId ? { ...item, quantity } : item));
  };

  const clearCart = () => {
    setCart([]);
    toast({ title: 'Order placed successfully!' });
  };

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would call an API
    setUser({ name: 'John Doe', email });
    toast({ title: 'Welcome back!', description: 'You have been logged in successfully.' });
  };

  const signup = (email: string, password: string, name: string) => {
    // Mock signup - in real app, this would call an API
    setUser({ name, email });
    toast({ title: 'Welcome!', description: 'Your account has been created successfully.' });
  };

  const logout = () => {
    setUser(null);
    toast({ title: 'Logged out', description: 'You have been logged out successfully.' });
  };

  const updateProfile = (name: string, email: string) => {
    setUser(prev => prev ? { ...prev, name, email } : null);
    toast({ title: 'Profile updated', description: 'Your profile has been updated successfully.' });
  };

  const addPaymentMethod = (method: PaymentMethod) => {
    setPaymentMethods(prev => [...prev, method]);
    toast({ title: 'Payment method added', description: `${method.type.toUpperCase()} payment method added successfully.` });
  };

  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      sidebarOpen,
      toggleSidebar,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      total,
      itemCount,
      user,
      login,
      signup,
      logout,
      updateProfile,
      paymentMethods,
      addPaymentMethod,
    }}>
      {children}
    </AppContext.Provider>
  );
};
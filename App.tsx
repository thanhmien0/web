
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
import { Product, CartItem } from './types';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onAddToCart={addToCart} />} />
            <Route path="/catalog" element={<Catalog onAddToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
            <Route path="/checkout" element={<Checkout items={cart} onComplete={clearCart} />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/order-success" element={
              <div className="max-w-md mx-auto py-20 text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h1 className="text-3xl font-bold mb-4">Đặt hàng thành công!</h1>
                <p className="text-gray-500 mb-8">Cảm ơn bạn đã mua sắm tại TechCam. Chúng tôi sẽ sớm liên hệ để xác nhận đơn hàng.</p>
                <Link to="/" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">Về trang chủ</Link>
              </div>
            } />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <h2 className="text-2xl font-black text-white mb-6">TechCam</h2>
              <p className="mb-8 text-gray-400">Thiên đường cho các tín đồ công nghệ và nhiếp ảnh chuyên nghiệp tại Việt Nam.</p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors"><Facebook className="h-5 w-5" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-pink-600 transition-colors"><Instagram className="h-5 w-5" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-400 transition-colors"><Twitter className="h-5 w-5" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-colors"><Youtube className="h-5 w-5" /></a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6">Liên kết</h3>
              <ul className="space-y-4">
                <li><Link to="/catalog" className="hover:text-blue-400 transition-colors">Sản phẩm</Link></li>
                <li><Link to="/catalog?cat=Laptop" className="hover:text-blue-400 transition-colors">Laptop</Link></li>
                <li><Link to="/catalog?cat=Camera" className="hover:text-blue-400 transition-colors">Máy ảnh</Link></li>
                <li><Link to="/admin" className="hover:text-blue-400 transition-colors">Quản trị</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-6">Hỗ trợ khách hàng</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Chính sách bảo hành</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Hướng dẫn thanh toán</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Chính sách vận chuyển</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Câu hỏi thường gặp</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-white font-bold text-lg mb-6">Liên hệ</h3>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0" />
                <span>123 Đường Công Nghệ, Quận 1, TP. Hồ Chí Minh</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <span>1900 6789</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <span>contact@techcam.vn</span>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-gray-800 text-center text-sm">
            <p>© 2024 TechCam Store. Design with expertise for professionals.</p>
          </div>
        </footer>

        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cart}
          onUpdateQty={updateCartQty}
          onRemove={removeFromCart}
        />
      </div>
    </Router>
  );
};

export default App;

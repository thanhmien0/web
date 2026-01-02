
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Cpu, Camera, Laptop, Zap, Award, Headphones } from 'lucide-react';
import { PRODUCTS } from '../mockData';
import { Product } from '../types';

interface HomeProps {
  onAddToCart: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onAddToCart }) => {
  const flashSaleItems = PRODUCTS.filter(p => p.isFlashSale);
  const featuredItems = PRODUCTS.slice(1, 4);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/techhero/1920/1080" 
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/40 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center text-white">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block bg-blue-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest animate-bounce">
              New Arrival 2024
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Công Nghệ Đỉnh Cao <br /> 
              <span className="text-blue-400">Tầm Nhìn Vượt Trội</span>
            </h1>
            <p className="text-xl text-gray-300">
              Khám phá bộ sưu tập máy tính và máy ảnh chuyên nghiệp nhất với ưu đãi lên tới 30%.
            </p>
            <div className="flex space-x-4">
              <Link to="/catalog" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center transition-all shadow-xl shadow-blue-500/20">
                Mua ngay <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold transition-all">
                Xem khuyến mãi
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Icons */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Laptop, title: 'Laptop Pro', color: 'blue' },
            { icon: Camera, title: 'Camera Gear', color: 'purple' },
            { icon: Cpu, title: 'PC Component', color: 'orange' },
            { icon: Headphones, title: 'Accessories', color: 'pink' }
          ].map((item, idx) => (
            <Link key={idx} to={`/catalog?cat=${encodeURIComponent(item.title)}`} className="group p-6 bg-white rounded-3xl border border-gray-100 hover:border-blue-500 shadow-sm hover:shadow-xl transition-all text-center">
              <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center bg-${item.color}-50 text-${item.color}-600 mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-gray-900">{item.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Zap className="h-8 w-8 text-red-500 fill-current" />
            <h2 className="text-3xl font-bold">Flash Sale</h2>
            <div className="flex space-x-2">
              <span className="bg-red-500 text-white px-2 py-1 rounded font-bold">02</span>
              <span className="font-bold">:</span>
              <span className="bg-red-500 text-white px-2 py-1 rounded font-bold">45</span>
              <span className="font-bold">:</span>
              <span className="bg-red-500 text-white px-2 py-1 rounded font-bold">12</span>
            </div>
          </div>
          <Link to="/catalog" className="text-blue-600 font-bold hover:underline">Xem tất cả</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {flashSaleItems.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={() => onAddToCart(p)} />
           ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Award className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-4xl font-black text-white mb-4">Sản Phẩm Nổi Bật</h2>
            <p className="text-gray-400">Những thiết bị được tin dùng nhất bởi các chuyên gia</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {featuredItems.map(p => (
                <ProductCard key={p.id} product={p} dark onAddToCart={() => onAddToCart(p)} />
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product, onAddToCart: () => void, dark?: boolean }> = ({ product, onAddToCart, dark }) => (
  <div className={`${dark ? 'bg-gray-800' : 'bg-white'} group rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border ${dark ? 'border-gray-700' : 'border-gray-100'}`}>
    <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
      <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
      {product.originalPrice && (
        <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
          -{Math.round((1 - product.price/product.originalPrice) * 100)}%
        </div>
      )}
    </Link>
    <div className="p-6">
      <Link to={`/product/${product.id}`} className={`block font-bold text-lg mb-2 line-clamp-1 hover:text-blue-500 transition-colors ${dark ? 'text-white' : 'text-gray-900'}`}>
        {product.name}
      </Link>
      <p className="text-blue-500 font-bold text-xl mb-4">{product.price.toLocaleString()}đ</p>
      <button 
        onClick={onAddToCart}
        className={`w-full py-3 rounded-xl font-bold transition-all ${dark ? 'bg-white text-gray-900 hover:bg-blue-500 hover:text-white' : 'bg-gray-100 text-gray-900 hover:bg-blue-600 hover:text-white'}`}
      >
        Mua ngay
      </button>
    </div>
  </div>
);

export default Home;

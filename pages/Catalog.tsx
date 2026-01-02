
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../mockData';
import { Product, Category } from '../types';

interface CatalogProps {
  onAddToCart: (product: Product) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onAddToCart }) => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const initialCat = searchParams.get('cat') as Category | null;

  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>(initialCat || 'All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000000]);
  const [sortBy, setSortBy] = useState('newest');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(q.toLowerCase()) || 
                            p.brand.toLowerCase().includes(q.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [q, selectedCategory, priceRange, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8 shrink-0">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Filter className="mr-2 h-5 w-5" /> Danh mục
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === 'All' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-gray-100 text-gray-600'}`}
              >
                Tất cả sản phẩm
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-gray-100 text-gray-600'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Khoảng giá</h3>
            <div className="space-y-4">
               <input 
                type="range" 
                min="0" 
                max="100000000" 
                step="1000000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>0đ</span>
                <span>{priceRange[1].toLocaleString()}đ</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Grid */}
        <main className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h1 className="text-2xl font-bold">
              {q ? `Kết quả cho "${q}"` : selectedCategory === 'All' ? 'Tất cả sản phẩm' : selectedCategory}
              <span className="ml-2 text-sm font-normal text-gray-500">({filteredProducts.length} sản phẩm)</span>
            </h1>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Sắp xếp:</span>
              <select 
                className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-blue-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Mới nhất</option>
                <option value="price-low">Giá: Thấp đến Cao</option>
                <option value="price-high">Giá: Cao đến Thấp</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
              <Search className="mx-auto h-12 w-12 text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm phù hợp.</p>
              <button 
                onClick={() => {setSelectedCategory('All'); setPriceRange([0, 100000000]);}}
                className="mt-4 text-blue-600 font-medium hover:underline"
              >
                Xóa tất cả bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                  <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.isFlashSale && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                        Flash Sale
                      </div>
                    )}
                  </Link>
                  <div className="p-5">
                    <p className="text-xs text-blue-600 font-bold mb-1 uppercase tracking-wider">{product.category}</p>
                    <Link to={`/product/${product.id}`} className="block text-lg font-bold text-gray-900 mb-2 hover:text-blue-600 line-clamp-1 transition-colors">
                      {product.name}
                    </Link>
                    <div className="flex items-baseline space-x-2 mb-4">
                      <span className="text-xl font-bold text-blue-600">{product.price.toLocaleString()}đ</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">{product.originalPrice.toLocaleString()}đ</span>
                      )}
                    </div>
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors"
                    >
                      Thêm vào giỏ
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Catalog;

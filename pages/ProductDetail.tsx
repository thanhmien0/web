
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Truck, ShieldCheck, RefreshCcw, Send, Sparkles, ShoppingCart } from 'lucide-react';
import { PRODUCTS } from '../mockData';
import { Product } from '../types';
import { getProductAssistant } from '../services/geminiService';

interface ProductDetailProps {
  onAddToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(product?.images[0] || '');
  const [aiMessage, setAiMessage] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
     if (product) setActiveImage(product.images[0]);
  }, [product]);

  if (!product) return <div className="p-20 text-center">Sản phẩm không tồn tại.</div>;

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiMessage.trim()) return;
    setIsAiLoading(true);
    const response = await getProductAssistant(aiMessage, product);
    setAiResponse(response || 'Xin lỗi, tôi không thể trả lời lúc này.');
    setAiMessage('');
    setIsAiLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
            <img 
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-blue-500 shadow-md scale-105' : 'border-transparent hover:border-gray-200'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt={`${product.name} ${idx}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-2">{product.brand} • {product.category}</p>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 fill-current ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-gray-500 text-sm">({product.rating} - {product.reviews.length} đánh giá)</span>
              <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">Còn hàng: {product.stock}</span>
            </div>
            <div className="flex items-baseline space-x-4">
              <span className="text-4xl font-black text-blue-600">{product.price.toLocaleString()}đ</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through">{product.originalPrice.toLocaleString()}đ</span>
              )}
            </div>
          </div>

          <div className="prose prose-sm text-gray-600 mb-8 max-w-none">
            <p>{product.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center p-3 bg-gray-50 rounded-xl">
              <Truck className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="text-xs font-bold text-gray-900">Giao hàng nhanh</p>
                <p className="text-[10px] text-gray-500">Miễn phí từ 500k</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-xl">
              <ShieldCheck className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="text-xs font-bold text-gray-900">Bảo hành 24 tháng</p>
                <p className="text-[10px] text-gray-500">Chính hãng 100%</p>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 mb-8">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all transform hover:scale-[1.02]"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>Thêm vào giỏ hàng</span>
            </button>
            <button className="p-4 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-colors">
              <RefreshCcw className="h-6 w-6 text-gray-400" />
            </button>
          </div>

          {/* AI Product Assistant */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-3xl border border-blue-100">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h3 className="font-bold text-blue-900">AI Assistant - Hỏi về sản phẩm</h3>
            </div>
            {aiResponse && (
              <div className="mb-4 bg-white p-4 rounded-2xl text-sm text-gray-700 shadow-sm animate-in fade-in slide-in-from-bottom-2">
                {aiResponse}
              </div>
            )}
            <form onSubmit={handleAskAi} className="relative">
              <input 
                type="text" 
                placeholder="Ví dụ: Sản phẩm này có hỗ trợ chơi game 4K không?"
                className="w-full bg-white border-none rounded-2xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-blue-500"
                value={aiMessage}
                onChange={(e) => setAiMessage(e.target.value)}
                disabled={isAiLoading}
              />
              <button 
                type="submit"
                disabled={isAiLoading}
                className="absolute right-2 top-1.5 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-300"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Specifications & Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
           <h2 className="text-2xl font-bold mb-6">Thông số kỹ thuật</h2>
           <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specs).map(([key, value], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4 text-sm font-bold text-gray-500 w-1/3">{key}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </div>
        </div>
        <div>
           <h2 className="text-2xl font-bold mb-6">Đánh giá khách hàng</h2>
           <div className="space-y-6">
              {product.reviews.length === 0 ? (
                <p className="text-gray-500 italic">Chưa có đánh giá nào cho sản phẩm này.</p>
              ) : (
                product.reviews.map(review => (
                  <div key={review.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                       <span className="font-bold">{review.user}</span>
                       <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                    <div className="flex text-yellow-400 mb-2">
                       {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 fill-current ${i < review.rating ? 'text-yellow-400' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">{review.comment}</p>
                  </div>
                ))
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

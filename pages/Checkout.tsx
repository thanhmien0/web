
import React, { useState } from 'react';
import { ShoppingBag, CreditCard, Truck, CheckCircle2, MapPin, Smartphone } from 'lucide-react';
import { CartItem } from '../types';
import { useNavigate } from 'react-router-dom';

interface CheckoutProps {
  items: CartItem[];
  onComplete: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Hồ Chí Minh',
    payment: 'cod'
  });

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 500000 ? 0 : 30000;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
      navigate('/order-success');
    }
  };

  if (items.length === 0 && step !== 3) {
    return (
      <div className="p-20 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-4">Giỏ hàng đang trống</h2>
        <button onClick={() => navigate('/catalog')} className="bg-blue-600 text-white px-6 py-2 rounded-lg">Quay lại mua sắm</button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Steps indicator */}
      <div className="flex items-center justify-center mb-12">
        {[
          { icon: MapPin, label: 'Thông tin' },
          { icon: CreditCard, label: 'Thanh toán' },
          { icon: CheckCircle2, label: 'Hoàn tất' }
        ].map((s, idx) => (
          <React.Fragment key={idx}>
             <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step > idx + 1 ? 'bg-green-500 text-white' : step === idx + 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <span className={`text-xs mt-2 font-bold ${step === idx + 1 ? 'text-blue-600' : 'text-gray-400'}`}>{s.label}</span>
             </div>
             {idx < 2 && <div className={`w-16 h-0.5 mx-2 ${step > idx + 1 ? 'bg-green-500' : 'bg-gray-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            {step === 1 && (
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <h2 className="text-xl font-bold mb-6">Thông tin giao hàng</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text" required placeholder="Họ và tên" 
                    className="w-full bg-gray-50 border-none rounded-xl py-3 px-4"
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                  <input 
                    type="tel" required placeholder="Số điện thoại" 
                    className="w-full bg-gray-50 border-none rounded-xl py-3 px-4"
                    value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <input 
                  type="email" required placeholder="Email" 
                  className="w-full bg-gray-50 border-none rounded-xl py-3 px-4"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                />
                <input 
                  type="text" required placeholder="Địa chỉ giao hàng" 
                  className="w-full bg-gray-50 border-none rounded-xl py-3 px-4"
                  value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>
            )}

            {step === 2 && (
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <h2 className="text-xl font-bold mb-6">Phương thức thanh toán</h2>
                <div className="space-y-4">
                  {[
                    { id: 'cod', label: 'Thanh toán khi nhận hàng (COD)', icon: Truck },
                    { id: 'momo', label: 'Ví điện tử Momo', icon: Smartphone },
                    { id: 'bank', label: 'Chuyển khoản ngân hàng', icon: CreditCard }
                  ].map(method => (
                    <label key={method.id} className={`flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${formData.payment === method.id ? 'border-blue-500 bg-blue-50' : 'border-gray-100 hover:border-gray-200'}`}>
                      <input 
                        type="radio" name="payment" 
                        className="hidden" 
                        checked={formData.payment === method.id}
                        onChange={() => setFormData({...formData, payment: method.id})}
                      />
                      <method.icon className={`h-6 w-6 mr-4 ${formData.payment === method.id ? 'text-blue-600' : 'text-gray-400'}`} />
                      <span className="font-bold text-gray-700">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-700 transition-all"
            >
              {step === 2 ? 'Xác nhận đặt hàng' : 'Tiếp tục'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 h-fit sticky top-24">
          <h2 className="text-xl font-bold mb-6">Đơn hàng của bạn</h2>
          <div className="space-y-4 mb-6">
            {items.map(item => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span className="text-gray-600">{item.product.name} x {item.quantity}</span>
                <span className="font-bold">{(item.product.price * item.quantity).toLocaleString()}đ</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-6 space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>Tạm tính</span>
              <span>{subtotal.toLocaleString()}đ</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Vận chuyển</span>
              <span>{shipping === 0 ? 'Miễn phí' : shipping.toLocaleString() + 'đ'}</span>
            </div>
            <div className="flex justify-between text-xl font-black text-blue-600">
              <span>Tổng cộng</span>
              <span>{total.toLocaleString()}đ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

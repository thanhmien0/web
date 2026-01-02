
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { LayoutDashboard, Package, ShoppingCart, Users, TrendingUp, DollarSign } from 'lucide-react';

const data = [
  { name: 'Thứ 2', sales: 4000 },
  { name: 'Thứ 3', sales: 3000 },
  { name: 'Thứ 4', sales: 2000 },
  { name: 'Thứ 5', sales: 2780 },
  { name: 'Thứ 6', sales: 1890 },
  { name: 'Thứ 7', sales: 2390 },
  { name: 'CN', sales: 3490 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-3xl font-black flex items-center">
          <LayoutDashboard className="mr-4 h-8 w-8 text-blue-600" /> Dashboard Quản Trị
        </h1>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-sm font-bold">
          Dữ liệu: Tháng 3, 2024
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { icon: DollarSign, label: 'Doanh thu', value: '1.250.000.000đ', trend: '+12%', color: 'blue' },
          { icon: ShoppingCart, label: 'Đơn hàng', value: '842', trend: '+5%', color: 'green' },
          { icon: Users, label: 'Khách hàng', value: '12.400', trend: '+18%', color: 'purple' },
          { icon: Package, label: 'Sản phẩm', value: '150', trend: 'Ổn định', color: 'orange' }
        ].map((metric, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className={`w-12 h-12 rounded-2xl bg-${metric.color}-50 text-${metric.color}-600 flex items-center justify-center mb-4`}>
              <metric.icon className="h-6 w-6" />
            </div>
            <p className="text-gray-500 text-sm font-medium mb-1">{metric.label}</p>
            <h3 className="text-2xl font-black mb-2">{metric.value}</h3>
            <span className={`text-xs font-bold ${metric.trend.includes('+') ? 'text-green-500' : 'text-gray-400'}`}>
              <TrendingUp className="inline h-3 w-3 mr-1" /> {metric.trend}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold mb-8">Doanh thu 7 ngày qua</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  cursor={{ fill: '#f8faff' }}
                />
                <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold mb-8">Lượng truy cập</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                />
                <Line type="monotone" dataKey="sales" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 6, fill: '#8b5cf6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold">Đơn hàng mới nhất</h2>
          <button className="text-blue-600 font-bold hover:underline">Xem tất cả</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase">Mã đơn</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase">Khách hàng</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase">Trạng thái</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase">Tổng cộng</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              { id: '#ORD-9201', customer: 'Lê Văn Tám', status: 'Đang giao', total: '2.490.000đ', statusColor: 'blue' },
              { id: '#ORD-9202', customer: 'Nguyễn Thị Hoa', status: 'Hoàn thành', total: '58.990.000đ', statusColor: 'green' },
              { id: '#ORD-9203', customer: 'Trần Minh Khôi', status: 'Đang xử lý', total: '34.500.000đ', statusColor: 'orange' }
            ].map((ord, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                <td className="px-8 py-4 font-bold text-gray-900">{ord.id}</td>
                <td className="px-8 py-4 text-gray-600">{ord.customer}</td>
                <td className="px-8 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-${ord.statusColor}-100 text-${ord.statusColor}-600`}>
                    {ord.status}
                  </span>
                </td>
                <td className="px-8 py-4 font-black text-gray-900">{ord.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;

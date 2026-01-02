
import { Product, Category } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    sku: 'LAP-MBP-14-2023',
    name: 'MacBook Pro 14 inch M3 Pro (2023)',
    price: 52990000,
    originalPrice: 55990000,
    category: Category.LAPTOP,
    brand: 'Apple',
    description: 'Chip M3 Pro mang lại hiệu suất vượt trội cho các tác vụ chuyên nghiệp.',
    specs: {
      'CPU': 'M3 Pro 11-core',
      'RAM': '18GB',
      'SSD': '512GB',
      'Màn hình': '14.2" Liquid Retina XDR'
    },
    images: ['https://picsum.photos/seed/mbp14/800/800', 'https://picsum.photos/seed/mbp14-2/800/800'],
    stock: 15,
    rating: 4.8,
    reviews: [
      { id: 'r1', user: 'Anh Tuấn', rating: 5, comment: 'Máy cực mạnh, màn hình quá đẹp!', date: '2024-03-10' }
    ],
    isFlashSale: true
  },
  {
    id: 'p2',
    sku: 'CAM-SONY-A7M4',
    name: 'Sony Alpha A7 Mark IV Body',
    price: 58990000,
    category: Category.CAMERA,
    brand: 'Sony',
    description: 'Cảm biến full-frame 33MP thế hệ mới, lấy nét theo ánh mắt thời gian thực.',
    specs: {
      'Cảm biến': '33MP Full-frame Exmor R CMOS',
      'Quay phim': '4K 60p 10-bit',
      'ISO': '100 - 51,200',
      'Lấy nét': '759 điểm Phase-detect'
    },
    images: ['https://picsum.photos/seed/sonya7iv/800/800'],
    stock: 5,
    rating: 4.9,
    reviews: []
  },
  {
    id: 'p3',
    sku: 'GPU-RTX-4080-ROG',
    name: 'ASUS ROG Strix GeForce RTX 4080 Super',
    price: 34500000,
    category: Category.COMPONENT,
    brand: 'ASUS',
    description: 'Hiệu năng đỉnh cao với kiến trúc Ada Lovelace và DLSS 3.',
    specs: {
      'Bộ nhớ': '16GB GDDR6X',
      'Xung nhịp': '2640 MHz (OC Mode)',
      'Cổng kết nối': '2 x HDMI 2.1, 3 x DisplayPort 1.4a'
    },
    images: ['https://picsum.photos/seed/rtx4080/800/800'],
    stock: 8,
    rating: 4.7,
    reviews: []
  },
  {
    id: 'p4',
    sku: 'CAM-CANON-R6II',
    name: 'Canon EOS R6 Mark II',
    price: 62000000,
    category: Category.CAMERA,
    brand: 'Canon',
    description: 'Tốc độ chụp lên tới 40fps, quay phim 4K 60p không crop.',
    specs: {
      'Cảm biến': '24.2MP Full-frame CMOS',
      'Tốc độ chụp': '40 fps (Electronic)',
      'Video': '4K60p 10-bit Internal'
    },
    images: ['https://picsum.photos/seed/canonr6/800/800'],
    stock: 3,
    rating: 4.6,
    reviews: []
  },
  {
    id: 'p5',
    sku: 'ACC-LOGI-MX3S',
    name: 'Logitech MX Master 3S',
    price: 2490000,
    category: Category.ACCESSORIES,
    brand: 'Logitech',
    description: 'Chuột không dây yên tĩnh nhất cho năng suất làm việc tối đa.',
    specs: {
      'DPI': '8000',
      'Kết nối': 'Logi Bolt, Bluetooth',
      'Pin': '70 ngày'
    },
    images: ['https://picsum.photos/seed/mx3s/800/800'],
    stock: 50,
    rating: 4.9,
    reviews: []
  }
];

export const CATEGORIES = Object.values(Category);

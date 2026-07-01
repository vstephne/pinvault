export interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  rating: number;
  reviews: number;
  source: 'amazon' | 'walmart';
  category: string;
  url: string;
  height: number; // for masonry variance
}

export const amazonProducts: Product[] = [
  { id: 'a1', title: 'Sony WH-1000XM5 Noise Cancelling Headphones', price: '$279.99', image: 'https://picsum.photos/seed/a1tech/400/520', rating: 4.8, reviews: 12430, source: 'amazon', category: 'Electronics', url: '#', height: 520 },
  { id: 'a2', title: 'Kindle Paperwhite — 16 GB', price: '$139.99', image: 'https://picsum.photos/seed/a2kindle/400/380', rating: 4.7, reviews: 8921, source: 'amazon', category: 'Electronics', url: '#', height: 380 },
  { id: 'a3', title: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker', price: '$89.99', image: 'https://picsum.photos/seed/a3pot/400/460', rating: 4.6, reviews: 45200, source: 'amazon', category: 'Kitchen', url: '#', height: 460 },
  { id: 'a4', title: 'Levi\'s Men\'s 505 Regular Fit Jeans', price: '$49.99', image: 'https://picsum.photos/seed/a4jeans/400/560', rating: 4.5, reviews: 6700, source: 'amazon', category: 'Fashion', url: '#', height: 560 },
  { id: 'a5', title: 'LEGO Technic Lamborghini Huracán', price: '$449.99', image: 'https://picsum.photos/seed/a5lego/400/400', rating: 4.9, reviews: 3201, source: 'amazon', category: 'Toys', url: '#', height: 400 },
  { id: 'a6', title: 'Bose QuietComfort 45 Bluetooth Headphones', price: '$249.00', image: 'https://picsum.photos/seed/a6bose/400/480', rating: 4.7, reviews: 9102, source: 'amazon', category: 'Electronics', url: '#', height: 480 },
  { id: 'a7', title: 'Vitamix 5200 Blender', price: '$449.95', image: 'https://picsum.photos/seed/a7vitamix/400/500', rating: 4.8, reviews: 14300, source: 'amazon', category: 'Kitchen', url: '#', height: 500 },
  { id: 'a8', title: 'Apple AirTag 4 Pack', price: '$99.00', image: 'https://picsum.photos/seed/a8airtag/400/350', rating: 4.8, reviews: 22100, source: 'amazon', category: 'Electronics', url: '#', height: 350 },
];

export const walmartProducts: Product[] = [
  { id: 'w1', title: 'Dyson V15 Detect Cordless Vacuum', price: '$599.99', image: 'https://picsum.photos/seed/w1dyson/400/500', rating: 4.7, reviews: 5600, source: 'walmart', category: 'Home', url: '#', height: 500 },
  { id: 'w2', title: 'Samsung 65" Class QLED 4K TV', price: '$797.99', image: 'https://picsum.photos/seed/w2tv/400/420', rating: 4.6, reviews: 3800, source: 'walmart', category: 'Electronics', url: '#', height: 420 },
  { id: 'w3', title: 'Weber Spirit II E-310 Gas Grill', price: '$499.00', image: 'https://picsum.photos/seed/w3grill/400/540', rating: 4.7, reviews: 7200, source: 'walmart', category: 'Outdoors', url: '#', height: 540 },
  { id: 'w4', title: 'KitchenAid 5-Qt Artisan Stand Mixer', price: '$379.99', image: 'https://picsum.photos/seed/w4mixer/400/460', rating: 4.9, reviews: 11000, source: 'walmart', category: 'Kitchen', url: '#', height: 460 },
  { id: 'w5', title: 'Nintendo Switch OLED Model', price: '$299.00', image: 'https://picsum.photos/seed/w5switch/400/390', rating: 4.8, reviews: 18400, source: 'walmart', category: 'Gaming', url: '#', height: 390 },
  { id: 'w6', title: 'Ninja AF101 Air Fryer 4 Qt', price: '$89.99', image: 'https://picsum.photos/seed/w6airfryer/400/480', rating: 4.7, reviews: 32600, source: 'walmart', category: 'Kitchen', url: '#', height: 480 },
  { id: 'w7', title: 'Apple iPad 10th Generation 64GB', price: '$349.00', image: 'https://picsum.photos/seed/w7ipad/400/530', rating: 4.8, reviews: 9800, source: 'walmart', category: 'Electronics', url: '#', height: 530 },
  { id: 'w8', title: 'Intex Ultra XTR Pool Set 24ft', price: '$799.99', image: 'https://picsum.photos/seed/w8pool/400/360', rating: 4.4, reviews: 2100, source: 'walmart', category: 'Outdoors', url: '#', height: 360 },
];

export const landingPins = [...amazonProducts.slice(0, 4), ...walmartProducts.slice(0, 4)].sort(
  () => Math.random() - 0.5,
);

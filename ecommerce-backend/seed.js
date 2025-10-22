const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const products = [
  {
    name: 'Wireless Headphones Pro',
    price: 4999,
    description: 'Premium sound quality with active noise cancellation. 30-hour battery life. Bluetooth 5.0 connectivity.',
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    rating: 4.5,
    reviews: 245,
    stock: 50,
    inStock: true,
    specifications: ['30-hour battery', 'ANC enabled', 'Bluetooth 5.0', 'Foldable design'],
  },
  {
    name: 'Smart Watch Ultra',
    price: 12999,
    description: 'Track fitness, monitor heart rate, and receive notifications. Water resistant IP68. AMOLED display.',
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    rating: 4.8,
    reviews: 512,
    stock: 30,
    inStock: true,
    specifications: ['AMOLED display', 'IP68 waterproof', 'Heart rate monitor', 'GPS enabled'],
  },
  {
    name: 'Premium Phone Case',
    price: 1299,
    description: 'Durable protection with premium materials. Available in multiple colors. Slim design.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1592286927505-1fed4715ded7?w=500&h=500&fit=crop',
    rating: 4.3,
    reviews: 189,
    stock: 100,
    inStock: true,
    specifications: ['Slim profile', 'Shock resistant', 'Multiple colors', 'Easy access buttons'],
  },
  {
    name: 'Ultra Fast USB-C Cable',
    price: 899,
    description: 'Fast charging cable, 2 meter length. Supports up to 60W charging. Nylon braided.',
    category: 'Cables',
    image: 'https://images.unsplash.com/photo-1609270635203-c92c9f2dc86a?w=500&h=500&fit=crop',
    rating: 4.6,
    reviews: 423,
    stock: 200,
    inStock: true,
    specifications: ['2-meter length', '60W charging', 'Nylon braided', 'Durable connectors'],
  },
  {
    name: 'Portable Bluetooth Speaker',
    price: 3499,
    description: 'Waterproof speaker with 12-hour battery. Crystal clear 360° sound. IPX7 rated.',
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 356,
    stock: 40,
    inStock: true,
    specifications: ['12-hour battery', 'IPX7 waterproof', '360° sound', 'Portable design'],
  },
  {
    name: 'Tempered Glass Screen Protector',
    price: 599,
    description: 'Tempered glass with 9H hardness. Anti-fingerprint coating. Easy installation.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1621532623489-adf5c41db534?w=500&h=500&fit=crop',
    rating: 4.4,
    reviews: 678,
    stock: 150,
    inStock: true,
    specifications: ['9H hardness', 'Anti-fingerprint', 'Easy installation', 'Bubble-free'],
  },
  {
    name: 'Fast Wireless Charger',
    price: 1999,
    description: 'Fast wireless charging pad. Works with all Qi-enabled devices. LED indicator.',
    category: 'Charging',
    image: 'https://images.unsplash.com/photo-1591511124258-6f93b6a3abf5?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 234,
    stock: 80,
    inStock: true,
    specifications: ['10W fast charging', 'Qi compatible', 'LED indicator', 'Non-slip base'],
  },
  {
    name: 'Adjustable Phone Stand',
    price: 799,
    description: 'Adjustable aluminum stand for phones and tablets. Foldable design. Non-slip base.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
    rating: 4.5,
    reviews: 156,
    stock: 120,
    inStock: true,
    specifications: ['Aluminum construction', 'Adjustable angle', 'Foldable', 'Universal fit'],
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('✓ Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log('✓ Added 8 products to database');

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
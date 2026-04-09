// backend/seedProducts.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

// Sample products data for each category
const sampleProducts = [
  // Textbooks (2 products)
  {
    title: "Engineering Mathematics - Volume 1",
    shortDescription: "Essential math textbook for engineering students",
    description: "Comprehensive mathematics textbook covering calculus, linear algebra, and differential equations. Perfect for first-year engineering students. Book is in good condition with minimal highlighting.",
    price: 350,
    category: "Textbooks",
    condition: "Good",
    location: "IMSEC Campus",
    color: "Blue",
    status: "APPROVED"
  },
  {
    title: "Data Structures and Algorithms",
    shortDescription: "Computer science fundamentals textbook",
    description: "Complete guide to data structures and algorithms with practical examples. Includes exercises and solutions. Excellent condition, no markings.",
    price: 450,
    category: "Textbooks",
    condition: "Excellent",
    location: "IMSEC Library",
    color: "Black",
    status: "APPROVED"
  },
  
  // Electronics (2 products)
  {
    title: "Laptop Dell Inspiron 15",
    shortDescription: "High-performance laptop for students",
    description: "Dell Inspiron 15 with Intel i5 processor, 8GB RAM, 256GB SSD. Perfect for programming and assignments. Battery life 4-5 hours. Minor scratches on lid.",
    price: 25000,
    category: "Electronics",
    condition: "Good",
    location: "Hostel Block A",
    color: "Silver",
    status: "APPROVED"
  },
  {
    title: "Wireless Bluetooth Headphones",
    shortDescription: "Noise-cancelling headphones for study",
    description: "Sony WH-CH520 wireless headphones with 35-hour battery life, comfortable design, excellent sound quality. Perfect for online classes and music.",
    price: 1200,
    category: "Electronics",
    condition: "Excellent",
    location: "IMSEC Campus",
    color: "Black",
    status: "APPROVED"
  },
  
  // Furniture (2 products)
  {
    title: "Study Table with Chair",
    shortDescription: "Wooden study table perfect for dorm",
    description: "Sturdy wooden study table with built-in bookshelf and comfortable chair. Dimensions: 4ft x 2ft. Good condition, minor scratches.",
    price: 1500,
    category: "Furniture",
    condition: "Good",
    location: "Hostel Block C",
    color: "Brown",
    status: "APPROVED"
  },
  {
    title: "Single Bed with Mattress",
    shortDescription: "Comfortable single bed for hostel room",
    description: "Metal frame single bed with 6-inch mattress. Easy to assemble. Mattress is clean and comfortable. Perfect for hostel rooms.",
    price: 3000,
    category: "Furniture",
    condition: "Good",
    location: "Hostel Block B",
    color: "Silver",
    status: "APPROVED"
  },
  
  // Clothing (2 products)
  {
    title: "College Jacket - Size M",
    shortDescription: "Official IMSEC college jacket",
    description: "Official IMSEC college jacket, size M. Worn only a few times. Perfect for college events and winter season. Machine washable.",
    price: 800,
    category: "Clothing",
    condition: "Excellent",
    location: "IMSEC Campus",
    color: "Navy Blue",
    status: "APPROVED"
  },
  {
    title: "Formal Shirt Collection (3 pieces)",
    shortDescription: "Set of formal shirts for presentations",
    description: "Set of 3 formal shirts (white, light blue, light gray) perfect for presentations and interviews. Size L. All in excellent condition.",
    price: 600,
    category: "Clothing",
    condition: "Excellent",
    location: "IMSEC Campus",
    color: "Mixed",
    status: "APPROVED"
  },
  
  // Stationery (2 products)
  {
    title: "Engineering Drawing Kit",
    shortDescription: "Complete drawing set for engineering students",
    description: "Complete engineering drawing kit including set squares, compass, protractor, mechanical pencils, and drawing sheets. Everything in good condition.",
    price: 400,
    category: "Stationery",
    condition: "Good",
    location: "IMSEC Campus",
    color: "Black",
    status: "APPROVED"
  },
  {
    title: "Scientific Calculator Casio FX-991EX",
    shortDescription: "Advanced scientific calculator",
    description: "Casio FX-991EX Classwiz scientific calculator. Perfect for engineering calculations. Battery powered, excellent condition with original box.",
    price: 800,
    category: "Stationery",
    condition: "Excellent",
    location: "IMSEC Library",
    color: "Black",
    status: "APPROVED"
  },
  
  // Sports & Fitness Gear (2 products)
  {
    title: "Badminton Racket with Shuttlecocks",
    shortDescription: "Complete badminton set for sports enthusiasts",
    description: "Yonex badminton racket with 3 shuttlecocks and carry bag. Great condition, perfect for evening sports sessions in college.",
    price: 1200,
    category: "Sports & Fitness Gear",
    condition: "Good",
    location: "IMSEC Sports Complex",
    color: "Red",
    status: "APPROVED"
  },
  {
    title: "Yoga Mat with Exercise Bands",
    shortDescription: "Complete fitness set for home workouts",
    description: "Non-slip yoga mat (6mm thick) with resistance bands set. Perfect for morning exercises and fitness routines. Clean and well-maintained.",
    price: 500,
    category: "Sports & Fitness Gear",
    condition: "Excellent",
    location: "Hostel Gym",
    color: "Blue",
    status: "APPROVED"
  },
  
  // Dorm & Apartment Essentials (2 products)
  {
    title: "Electric Kettle 1.5L",
    shortDescription: "Fast boiling electric kettle",
    description: "1.5L electric kettle with auto shut-off feature. Perfect for making tea, coffee, or instant noodles in hostel room. Good condition.",
    price: 600,
    category: "Dorm & Apartment Essentials",
    condition: "Good",
    location: "Hostel Block A",
    color: "White",
    status: "APPROVED"
  },
  {
    title: "Study Lamp with USB Charging",
    shortDescription: "LED study lamp with USB port",
    description: "Adjustable LED study lamp with USB charging port for phones. Eye-friendly light, perfect for late-night studies. Clip-on design.",
    price: 350,
    category: "Dorm & Apartment Essentials",
    condition: "Excellent",
    location: "IMSEC Campus",
    color: "Black",
    status: "APPROVED"
  }
];

// Sample user data
const sampleUsers = [
  {
    fullname: {
      firstname: "Rahul",
      lastname: "Kumar"
    },
    email: "rahul.kumar@imsec.ac.in",
    phone: "9876543210",
    university: "IMSEC",
    course: "Computer Science",
    yearOfGrad: 2025,
    password: "password123",
    role: "user"
  },
  {
    fullname: {
      firstname: "Priya",
      lastname: "Sharma"
    },
    email: "priya.sharma@imsec.ac.in",
    phone: "9876543211",
    university: "IMSEC",
    course: "Electronics",
    yearOfGrad: 2024,
    password: "password123",
    role: "user"
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    
    console.log('Cleared existing data');
    
    // Create sample users
    const users = await User.create(sampleUsers);
    console.log(`Created ${users.length} sample users`);
    
    // Create sample products with alternating sellers
    const productsWithSellers = sampleProducts.map((product, index) => ({
      ...product,
      seller: users[index % users.length]._id,
      sellerPhone: users[index % users.length].phone
    }));
    
    const products = await Product.create(productsWithSellers);
    console.log(`Created ${products.length} sample products`);
    
    // Display created products by category
    const categories = [...new Set(products.map(p => p.category))];
    console.log('\nProducts created by category:');
    categories.forEach(category => {
      const count = products.filter(p => p.category === category).length;
      console.log(`${category}: ${count} products`);
    });
    
    console.log('\nDatabase seeded successfully!');
    console.log('Sample users:');
    users.forEach(user => {
      console.log(`Email: ${user.email}, Password: password123`);
    });
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
}

// Run the seed function
if (require.main === module) {
  // Load environment variables
  require('dotenv').config();
  
  // Connect to database and seed
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log('Connected to database');
      seedDatabase();
    })
    .catch((error) => {
      console.error('Database connection error:', error);
      process.exit(1);
    });
}

module.exports = seedDatabase;

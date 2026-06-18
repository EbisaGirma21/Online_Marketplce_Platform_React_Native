// ─── Categories ──────────────────────────────────────────────────────────────
export const SAMPLE_CATEGORIES = [
  { _id: "cat1", catagory: "Electronics", icon: "laptop-outline" },
  { _id: "cat2", catagory: "Fashion", icon: "shirt-outline" },
  { _id: "cat3", catagory: "Vehicles", icon: "car-outline" },
  { _id: "cat4", catagory: "Furniture", icon: "bed-outline" },
  { _id: "cat5", catagory: "Sports", icon: "basketball-outline" },
  { _id: "cat6", catagory: "Books", icon: "book-outline" },
  { _id: "cat7", catagory: "Home & Garden", icon: "home-outline" },
  { _id: "cat8", catagory: "Toys", icon: "game-controller-outline" },
];

// ─── Users ────────────────────────────────────────────────────────────────────
export const SAMPLE_USERS = [
  {
    _id: "u1",
    firstName: "Abebe",
    lastName: "Kebede",
    email: "demo@mymarket.com", // primary demo login
    password: "demo1234",
    phoneNumber: "+251911234567",
    address: "Addis Ababa, Bole",
    role: "seller",
    image: {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    },
  },
  {
    _id: "u2",
    firstName: "Liya",
    lastName: "Tadesse",
    email: "liya@mymarket.com",
    password: "liya1234",
    phoneNumber: "+251922345678",
    address: "Addis Ababa, Kazanchis",
    role: "seller",
    image: {
      url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    },
  },
  {
    _id: "u3",
    firstName: "Dawit",
    lastName: "Bekele",
    email: "dawit@mymarket.com",
    password: "dawit1234",
    phoneNumber: "+251933456789",
    address: "Addis Ababa, Piazza",
    role: "buyer",
    image: {
      url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    },
  },
];

// Default demo user (first in list)
export const SAMPLE_USER = SAMPLE_USERS[0];

// ─── Products ─────────────────────────────────────────────────────────────────
export const SAMPLE_PRODUCTS = [
  {
    _id: "p1",
    productName: "MacBook Pro",
    brandName: "Apple",
    modelName: 'M3 Pro 16"',
    specification: "16GB RAM, 512GB SSD, 12-core CPU",
    price: 85000,
    condition: "New",
    shortDescription:
      "Latest Apple MacBook Pro with M3 Pro chip. Incredible performance for professionals.",
    productLocation: "Addis Ababa, Bole",
    catagory: "cat1",
    image: {
      url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    },
    productOwner: SAMPLE_USERS[1],
    amount: 1,
  },
  {
    _id: "p2",
    productName: "iPhone 15 Pro",
    brandName: "Apple",
    modelName: "15 Pro Max",
    specification: "256GB, Titanium, A17 Pro",
    price: 65000,
    condition: "New",
    shortDescription:
      "Brand new iPhone 15 Pro Max with titanium design. Action button and USB-C.",
    productLocation: "Addis Ababa, Kazanchis",
    catagory: "cat1",
    image: {
      url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
    },
    productOwner: SAMPLE_USERS[2],
    amount: 2,
  },
  {
    _id: "p3",
    productName: "Samsung Galaxy S24 Ultra",
    brandName: "Samsung",
    modelName: "S24 Ultra",
    specification: "512GB, 12GB RAM, 200MP Camera",
    price: 55000,
    condition: "New",
    shortDescription:
      "Flagship Samsung with built-in S Pen and 200MP camera system.",
    productLocation: "Addis Ababa, Piazza",
    catagory: "cat1",
    image: {
      url: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
    },
    productOwner: SAMPLE_USERS[1],
    amount: 3,
  },
  {
    _id: "p4",
    productName: "Sony WH-1000XM5",
    brandName: "Sony",
    modelName: "WH-1000XM5",
    specification: "30hr battery, Bluetooth 5.2, Hi-Res Audio",
    price: 18000,
    condition: "New",
    shortDescription:
      "Industry-leading noise cancellation for immersive sound.",
    productLocation: "Addis Ababa, Mexico",
    catagory: "cat1",
    image: {
      url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    },
    productOwner: SAMPLE_USERS[2],
    amount: 5,
  },
  {
    _id: "p5",
    productName: "Nike Air Max 270",
    brandName: "Nike",
    modelName: "Air Max 270",
    specification: "Size 42, Black/White, Lightweight mesh",
    price: 9500,
    condition: "New",
    shortDescription:
      "The Nike Air Max 270 delivers all-day comfort with a bold look.",
    productLocation: "Addis Ababa, Merkato",
    catagory: "cat2",
    image: {
      url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    },
    productOwner: SAMPLE_USERS[1],
    amount: 10,
  },
  {
    _id: "p6",
    productName: "Levi's 501 Jeans",
    brandName: "Levi's",
    modelName: "501 Original",
    specification: "Size 32x32, Dark wash, 100% Cotton",
    price: 4500,
    condition: "New",
    shortDescription:
      "The original straight leg jeans since 1873. Timeless style.",
    productLocation: "Addis Ababa, Arat Kilo",
    catagory: "cat2",
    image: {
      url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    },
    productOwner: SAMPLE_USERS[0],
    amount: 15,
  },
  {
    _id: "p7",
    productName: "Toyota Land Cruiser",
    brandName: "Toyota",
    modelName: "Land Cruiser 200",
    specification: "2019, V8 4.5L Diesel, 4WD, 120,000km",
    price: 4800000,
    condition: "Used",
    shortDescription:
      "Well-maintained Toyota Land Cruiser 200 series. Full service history.",
    productLocation: "Addis Ababa, CMC",
    catagory: "cat3",
    image: {
      url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400",
    },
    productOwner: SAMPLE_USERS[2],
    amount: 1,
  },
  {
    _id: "p8",
    productName: "KIVIK Sofa Set",
    brandName: "IKEA",
    modelName: "KIVIK Series",
    specification: "3+2 seater, Grey fabric, Solid wood legs",
    price: 32000,
    condition: "Like New",
    shortDescription:
      "Comfortable IKEA sofa set. Used only 6 months, moving sale.",
    productLocation: "Addis Ababa, Sarbet",
    catagory: "cat4",
    image: {
      url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
    },
    productOwner: SAMPLE_USERS[1],
    amount: 1,
  },
  {
    _id: "p9",
    productName: "iPad Pro 12.9",
    brandName: "Apple",
    modelName: "iPad Pro M2",
    specification: "256GB, WiFi + Cellular, Space Gray",
    price: 48000,
    condition: "New",
    shortDescription:
      "The ultimate iPad with M2 chip and Liquid Retina XDR display.",
    productLocation: "Addis Ababa, Lebu",
    catagory: "cat1",
    image: {
      url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    },
    productOwner: SAMPLE_USERS[0],
    amount: 2,
  },
  {
    _id: "p10",
    productName: "Gaming Chair",
    brandName: "DXRacer",
    modelName: "Formula Series",
    specification: "Ergonomic, PU leather, 180° recline, Black/Red",
    price: 15000,
    condition: "New",
    shortDescription:
      "Professional gaming chair with lumbar support and adjustable armrests.",
    productLocation: "Addis Ababa, Megenagna",
    catagory: "cat4",
    image: {
      url: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400",
    },
    productOwner: SAMPLE_USERS[2],
    amount: 4,
  },
  {
    _id: "p11",
    productName: "Adidas Ultraboost 23",
    brandName: "Adidas",
    modelName: "Ultraboost 23",
    specification: "Size 41, White/Black, BOOST midsole",
    price: 12000,
    condition: "New",
    shortDescription: "Energy-returning BOOST cushioning for the perfect run.",
    productLocation: "Addis Ababa, Bole",
    catagory: "cat2",
    image: {
      url: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400",
    },
    productOwner: SAMPLE_USERS[1],
    amount: 7,
  },
  {
    _id: "p12",
    productName: "LG 4K OLED TV",
    brandName: "LG",
    modelName: 'C3 OLED 55"',
    specification: "55 inch, 4K, 120Hz, webOS, Dolby Vision",
    price: 95000,
    condition: "New",
    shortDescription:
      "Stunning OLED picture quality with perfect blacks and vivid colors.",
    productLocation: "Addis Ababa, Mexico",
    catagory: "cat1",
    image: {
      url: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400",
    },
    productOwner: SAMPLE_USERS[0],
    amount: 2,
  },
];

// ─── Wishlist (products saved by demo user) ───────────────────────────────────
export const SAMPLE_WISHLIST = [
  SAMPLE_PRODUCTS[0],
  SAMPLE_PRODUCTS[3],
  SAMPLE_PRODUCTS[4],
  SAMPLE_PRODUCTS[8],
];

// ─── Chat messages ────────────────────────────────────────────────────────────
export const SAMPLE_CHAT_THREADS = [
  {
    _id: "u2",
    firstName: "Liya",
    lastName: "Tadesse",
    image: {
      url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    },
    recentMessage: {
      message: "Is the MacBook still available?",
      senderId: "u2",
    },
    chatStatus: "unseen",
    lastStatusChange: new Date(Date.now() - 600000).toISOString(),
    unSeenMessage: 2,
  },
  {
    _id: "u3",
    firstName: "Dawit",
    lastName: "Bekele",
    image: {
      url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    },
    recentMessage: {
      message: "Can you lower the price a bit?",
      senderId: "u3",
    },
    chatStatus: "unseen",
    lastStatusChange: new Date(Date.now() - 3600000).toISOString(),
    unSeenMessage: 1,
  },
  {
    _id: "u4",
    firstName: "Sara",
    lastName: "Haile",
    image: {
      url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    },
    recentMessage: { message: "Thank you, I'll take it!", senderId: "u1" },
    chatStatus: "seen",
    lastStatusChange: new Date(Date.now() - 86400000).toISOString(),
    unSeenMessage: 0,
  },
];

// ─── Messages inside a chat thread ───────────────────────────────────────────
export const SAMPLE_CHAT_MESSAGES = {
  u2: [
    {
      _id: "msg1",
      senderId: { _id: "u2" },
      message: "Hi! Is the MacBook still available?",
      timeStamp: new Date(Date.now() - 620000).toISOString(),
    },
    {
      _id: "msg2",
      senderId: { _id: "u1" },
      message: "Yes it is! Brand new, just opened.",
      timeStamp: new Date(Date.now() - 600000).toISOString(),
    },
    {
      _id: "msg3",
      senderId: { _id: "u2" },
      message: "Is the MacBook still available?",
      timeStamp: new Date(Date.now() - 580000).toISOString(),
    },
  ],
  u3: [
    {
      _id: "msg4",
      senderId: { _id: "u3" },
      message: "Hello, can you lower the price?",
      timeStamp: new Date(Date.now() - 3700000).toISOString(),
    },
    {
      _id: "msg5",
      senderId: { _id: "u1" },
      message: "The best I can do is 63,000 ETB.",
      timeStamp: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      _id: "msg6",
      senderId: { _id: "u3" },
      message: "Can you lower the price a bit?",
      timeStamp: new Date(Date.now() - 3500000).toISOString(),
    },
  ],
  u4: [
    {
      _id: "msg7",
      senderId: { _id: "u4" },
      message: "I'm interested in the jeans.",
      timeStamp: new Date(Date.now() - 90000000).toISOString(),
    },
    {
      _id: "msg8",
      senderId: { _id: "u1" },
      message: "Sure! Available in your size?",
      timeStamp: new Date(Date.now() - 87000000).toISOString(),
    },
    {
      _id: "msg9",
      senderId: { _id: "u1" },
      message: "Thank you, I'll take it!",
      timeStamp: new Date(Date.now() - 86400000).toISOString(),
    },
  ],
};

// ─── Banners ──────────────────────────────────────────────────────────────────
export const SAMPLE_BANNERS = [
  {
    id: "b1",
    title: "Up to 40% Off",
    subtitle: "On Electronics this week",
    backgroundColor: "#005249",
    textColor: "#ffffff",
  },
  {
    id: "b2",
    title: "New Arrivals",
    subtitle: "Shop the latest fashion",
    backgroundColor: "#7635dc",
    textColor: "#ffffff",
  },
  {
    id: "b3",
    title: "Flash Sale",
    subtitle: "Ends in 24 hours",
    backgroundColor: "#b72136",
    textColor: "#ffffff",
  },
];

// ─── Notifications ────────────────────────────────────────────────────────────
export const SAMPLE_NOTIFICATIONS = [...SAMPLE_CHAT_THREADS];

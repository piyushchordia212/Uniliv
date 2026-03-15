import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { propertiesTable, bookingsTable, paymentsTable } from "@workspace/db";

const router: IRouter = Router();

const SAMPLE_PROPERTIES = [
  {
    id: "prop_001",
    name: "GreenView PG for Boys",
    type: "pg",
    city: "Delhi",
    locality: "Hauz Khas",
    address: "12A, Green Park Extension, Hauz Khas, New Delhi - 110016",
    price: "8500",
    originalPrice: "10000",
    gender: "male",
    rating: "4.7",
    reviewCount: 128,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
    ],
    amenities: ["WiFi", "AC", "Food", "Laundry", "Power Backup", "Security"],
    verified: true,
    distanceFromCollege: "1.2 km from IIT Delhi",
    availableRooms: 4,
    description: "Premium PG accommodation with modern amenities, ideal for IIT Delhi students. Spacious rooms with high-speed WiFi, 3-time home-cooked meals, and 24/7 security.",
    rules: ["No alcohol", "Visitors allowed till 8PM", "Quiet hours after 10PM", "No smoking"],
    curfewTime: "11:00 PM",
    roomTypes: [
      { id: "rt_001_1", type: "Single Room", price: 8500, available: 2, amenities: ["AC", "Wardrobe", "Study Table"], size: "150 sq ft" },
      { id: "rt_001_2", type: "Double Sharing", price: 6000, available: 2, amenities: ["AC", "Wardrobe", "Study Table"], size: "200 sq ft" },
    ],
    nearbyColleges: ["IIT Delhi (1.2 km)", "AIIMS (2.5 km)", "JNU (3.1 km)"],
    safetyFeatures: ["CCTV Cameras", "24/7 Guard", "Fire Extinguisher", "Emergency Exit"],
    ownerName: "Ramesh Kumar",
    ownerPhone: "+91 98765 43210",
  },
  {
    id: "prop_002",
    name: "Shanti Girls Hostel",
    type: "hostel",
    city: "Bangalore",
    locality: "Koramangala",
    address: "45, 5th Block, Koramangala, Bangalore - 560034",
    price: "9000",
    originalPrice: "11000",
    gender: "female",
    rating: "4.5",
    reviewCount: 89,
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    ],
    amenities: ["WiFi", "AC", "Food", "CCTV", "Washing Machine", "Geyser"],
    verified: true,
    distanceFromCollege: "0.8 km from Christ University",
    availableRooms: 6,
    description: "Safe and secure hostel for working women and students near tech parks. Well-maintained rooms with homely atmosphere and nutritious meals.",
    rules: ["Female residents only", "No male visitors in rooms", "Sign in-out register", "Night curfew at 10PM"],
    curfewTime: "10:00 PM",
    roomTypes: [
      { id: "rt_002_1", type: "Single Room", price: 9000, available: 3, amenities: ["AC", "Wardrobe", "Attached Bath"], size: "130 sq ft" },
      { id: "rt_002_2", type: "Double Sharing", price: 6500, available: 3, amenities: ["AC", "Wardrobe", "Shared Bath"], size: "180 sq ft" },
      { id: "rt_002_3", type: "Triple Sharing", price: 5000, available: 0, amenities: ["Fan", "Wardrobe", "Shared Bath"], size: "220 sq ft" },
    ],
    nearbyColleges: ["Christ University (0.8 km)", "St. Joseph's (2.1 km)", "MG Road (1.5 km)"],
    safetyFeatures: ["CCTV Cameras", "Female Warden", "Biometric Entry", "Emergency Contact"],
    ownerName: "Sunita Devi",
    ownerPhone: "+91 87654 32109",
  },
  {
    id: "prop_003",
    name: "Urban Nest Co-living",
    type: "pg",
    city: "Mumbai",
    locality: "Andheri West",
    address: "B-12, Versova Road, Andheri West, Mumbai - 400061",
    price: "14000",
    originalPrice: "16500",
    gender: "co-ed",
    rating: "4.8",
    reviewCount: 215,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    ],
    amenities: ["WiFi", "AC", "Gym", "Rooftop", "Laundry", "Food", "Power Backup"],
    verified: true,
    distanceFromCollege: "2.1 km from Mithibai College",
    availableRooms: 2,
    description: "Premium co-living space with community events, high-speed internet, and modern amenities. Perfect for young professionals and students seeking a vibrant community.",
    rules: ["No parties without permission", "Common area cleanliness", "Respect quiet hours (11PM-7AM)", "Guests must register"],
    curfewTime: "No curfew",
    roomTypes: [
      { id: "rt_003_1", type: "Studio", price: 14000, available: 1, amenities: ["AC", "Kitchenette", "Private Bath"], size: "250 sq ft" },
      { id: "rt_003_2", type: "Single Room", price: 12000, available: 1, amenities: ["AC", "Wardrobe", "Shared Bath"], size: "160 sq ft" },
    ],
    nearbyColleges: ["Mithibai College (2.1 km)", "NMIMS (3.5 km)", "KC College (4 km)"],
    safetyFeatures: ["24/7 Security", "CCTV", "Key Card Access", "Fire Safety System"],
    ownerName: "Vikram Mehta",
    ownerPhone: "+91 76543 21098",
  },
  {
    id: "prop_004",
    name: "Scholar's Den PG",
    type: "pg",
    city: "Pune",
    locality: "Kothrud",
    address: "21, Karve Road, Kothrud, Pune - 411038",
    price: "7000",
    originalPrice: "8500",
    gender: "male",
    rating: "4.3",
    reviewCount: 67,
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800",
      "https://images.unsplash.com/photo-1594484208280-efa00f96fc21?w=800",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800",
    ],
    amenities: ["WiFi", "Food", "CCTV", "Parking", "Study Room"],
    verified: false,
    distanceFromCollege: "0.5 km from MIT Pune",
    availableRooms: 8,
    description: "Budget-friendly PG with a dedicated study room and home-cooked food. Great location near MIT Pune with easy access to public transport.",
    rules: ["No smoking on premises", "Maintain common area cleanliness", "Night curfew 11PM"],
    curfewTime: "11:00 PM",
    roomTypes: [
      { id: "rt_004_1", type: "Single Room", price: 7000, available: 3, amenities: ["Fan", "Wardrobe"], size: "120 sq ft" },
      { id: "rt_004_2", type: "Double Sharing", price: 5000, available: 5, amenities: ["Fan", "Wardrobe"], size: "160 sq ft" },
    ],
    nearbyColleges: ["MIT Pune (0.5 km)", "Symbiosis (1.8 km)", "COEP (2.3 km)"],
    safetyFeatures: ["CCTV Cameras", "Security Guard", "Fire Extinguisher"],
    ownerName: "Pradeep Joshi",
    ownerPhone: "+91 65432 10987",
  },
  {
    id: "prop_005",
    name: "Sunshine Girls PG",
    type: "pg",
    city: "Delhi",
    locality: "Lajpat Nagar",
    address: "C-47, Lajpat Nagar II, New Delhi - 110024",
    price: "9500",
    originalPrice: "11500",
    gender: "female",
    rating: "4.6",
    reviewCount: 143,
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800",
      "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800",
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800",
      "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800",
    ],
    amenities: ["WiFi", "AC", "Food", "CCTV", "Geyser", "Laundry", "Beauty Parlour"],
    verified: true,
    distanceFromCollege: "1.5 km from Lady Shri Ram",
    availableRooms: 3,
    description: "Comfortable and secure PG for women with a homely feel. Nutritious meals, clean environment, and a vibrant community of working professionals and students.",
    rules: ["Female residents only", "No outsiders after 8PM", "Maintain cleanliness", "No late night noise"],
    curfewTime: "10:30 PM",
    roomTypes: [
      { id: "rt_005_1", type: "Single Room", price: 9500, available: 1, amenities: ["AC", "Wardrobe", "Study Table", "Attached Bath"], size: "145 sq ft" },
      { id: "rt_005_2", type: "Double Sharing", price: 7000, available: 2, amenities: ["AC", "Wardrobe", "Shared Bath"], size: "190 sq ft" },
    ],
    nearbyColleges: ["Lady Shri Ram (1.5 km)", "Delhi University (3 km)", "SRCC (2.8 km)"],
    safetyFeatures: ["24/7 CCTV", "Female Caretaker", "Emergency Button", "Visitor Register"],
    ownerName: "Meena Sharma",
    ownerPhone: "+91 54321 09876",
  },
  {
    id: "prop_006",
    name: "Campus View Hostel",
    type: "hostel",
    city: "Bangalore",
    locality: "Whitefield",
    address: "Tech Park Road, Whitefield, Bangalore - 560066",
    price: "11000",
    originalPrice: "13000",
    gender: "co-ed",
    rating: "4.4",
    reviewCount: 98,
    images: [
      "https://images.unsplash.com/photo-1523192193543-6e7296d960e4?w=800",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
      "https://images.unsplash.com/photo-1543248939-ff40856f65d4?w=800",
    ],
    amenities: ["WiFi", "AC", "Cafeteria", "Gym", "Game Room", "Laundry", "Parking"],
    verified: true,
    distanceFromCollege: "0.3 km from ITPL Tech Park",
    availableRooms: 12,
    description: "Modern hostel facility designed for tech professionals and engineering students. State-of-the-art amenities, high-speed internet, and a thriving community.",
    rules: ["Maintain silence in study areas", "Cafeteria timings 7AM-10PM", "Register guests at reception"],
    curfewTime: "No curfew",
    roomTypes: [
      { id: "rt_006_1", type: "Single Room", price: 11000, available: 5, amenities: ["AC", "Private Bath", "Work Desk"], size: "180 sq ft" },
      { id: "rt_006_2", type: "Double Sharing", price: 8000, available: 7, amenities: ["AC", "Shared Bath", "Work Desk"], size: "240 sq ft" },
    ],
    nearbyColleges: ["ITPL Tech Park (0.3 km)", "Phoenix Marketcity (1 km)", "Manyata Tech Park (5 km)"],
    safetyFeatures: ["Biometric Access", "24/7 Security", "CCTV", "Emergency Response"],
    ownerName: "TechLive Properties",
    ownerPhone: "+91 43210 98765",
  },
];

router.post("/properties", async (req, res) => {
  try {
    await db.delete(propertiesTable);
    for (const prop of SAMPLE_PROPERTIES) {
      await db.insert(propertiesTable).values(prop as any).onConflictDoNothing();
    }
    res.json({ message: `Seeded ${SAMPLE_PROPERTIES.length} properties` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Seed failed" });
  }
});

router.post("/demo-bookings", async (req, res) => {
  try {
    const demoBookings = [
      {
        id: "booking_demo_001",
        userId: "user_demo",
        propertyId: "prop_001",
        propertyName: "GreenView PG for Boys",
        propertyAddress: "12A, Green Park Extension, Hauz Khas, New Delhi",
        propertyImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
        roomType: "Single Room",
        status: "active",
        moveInDate: "2024-01-15",
        moveOutDate: "2024-12-15",
        monthlyRent: "8500",
        securityDeposit: "17000",
        kycStatus: "verified",
      },
    ];

    const demoPayments = [
      {
        id: "pay_demo_001",
        userId: "user_demo",
        bookingId: "booking_demo_001",
        propertyName: "GreenView PG for Boys",
        type: "deposit",
        amount: "17000",
        status: "completed",
        method: "upi",
        description: "Security deposit payment",
        paidAt: "2024-01-10T10:30:00Z",
      },
      {
        id: "pay_demo_002",
        userId: "user_demo",
        bookingId: "booking_demo_001",
        propertyName: "GreenView PG for Boys",
        type: "rent",
        amount: "8500",
        status: "completed",
        method: "upi",
        description: "January 2024 rent",
        dueDate: "2024-01-01",
        paidAt: "2024-01-01T09:00:00Z",
      },
      {
        id: "pay_demo_003",
        userId: "user_demo",
        bookingId: "booking_demo_001",
        propertyName: "GreenView PG for Boys",
        type: "rent",
        amount: "8500",
        status: "completed",
        method: "card",
        description: "February 2024 rent",
        dueDate: "2024-02-01",
        paidAt: "2024-02-01T11:00:00Z",
      },
      {
        id: "pay_demo_004",
        userId: "user_demo",
        bookingId: "booking_demo_001",
        propertyName: "GreenView PG for Boys",
        type: "rent",
        amount: "8500",
        status: "pending",
        description: "March 2024 rent",
        dueDate: "2024-03-01",
      },
      {
        id: "pay_demo_005",
        userId: "user_demo",
        bookingId: "booking_demo_001",
        propertyName: "GreenView PG for Boys",
        type: "cashback",
        amount: "250",
        status: "completed",
        description: "Referral bonus cashback",
        paidAt: "2024-02-15T12:00:00Z",
      },
    ];

    for (const b of demoBookings) {
      await db.insert(bookingsTable).values(b as any).onConflictDoNothing();
    }
    for (const p of demoPayments) {
      await db.insert(paymentsTable).values(p as any).onConflictDoNothing();
    }

    res.json({ message: "Demo bookings and payments seeded" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Seed failed" });
  }
});

export default router;

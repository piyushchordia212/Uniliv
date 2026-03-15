import { pgTable, text, integer, numeric, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const usersTable = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  college: text("college"),
  city: text("city"),
  profileImage: text("profile_image"),
  kycVerified: boolean("kyc_verified").default(false).notNull(),
  referralCode: text("referral_code").notNull(),
  walletBalance: numeric("wallet_balance", { precision: 10, scale: 2 }).default("0").notNull(),
  preferences: jsonb("preferences"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const propertiesTable = pgTable("properties", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // pg | hostel
  city: text("city").notNull(),
  locality: text("locality").notNull(),
  address: text("address").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: numeric("original_price", { precision: 10, scale: 2 }),
  gender: text("gender").notNull(), // male | female | co-ed
  rating: numeric("rating", { precision: 3, scale: 1 }).default("4.0").notNull(),
  reviewCount: integer("review_count").default(0).notNull(),
  images: jsonb("images").notNull(),
  amenities: jsonb("amenities").notNull(),
  verified: boolean("verified").default(false).notNull(),
  distanceFromCollege: text("distance_from_college"),
  availableRooms: integer("available_rooms").default(0).notNull(),
  description: text("description"),
  rules: jsonb("rules"),
  curfewTime: text("curfew_time"),
  roomTypes: jsonb("room_types"),
  nearbyColleges: jsonb("nearby_colleges"),
  safetyFeatures: jsonb("safety_features"),
  ownerId: text("owner_id"),
  ownerName: text("owner_name"),
  ownerPhone: text("owner_phone"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bookingsTable = pgTable("bookings", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  propertyId: text("property_id").notNull(),
  propertyName: text("property_name").notNull(),
  propertyAddress: text("property_address").notNull(),
  propertyImage: text("property_image"),
  roomType: text("room_type").notNull(),
  status: text("status").notNull().default("pending"), // pending | confirmed | active | completed | cancelled
  moveInDate: text("move_in_date").notNull(),
  moveOutDate: text("move_out_date"),
  monthlyRent: numeric("monthly_rent", { precision: 10, scale: 2 }).notNull(),
  securityDeposit: numeric("security_deposit", { precision: 10, scale: 2 }).notNull(),
  agreementUrl: text("agreement_url"),
  kycStatus: text("kyc_status").notNull().default("pending"), // pending | submitted | verified | rejected
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const paymentsTable = pgTable("payments", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  bookingId: text("booking_id").notNull(),
  propertyName: text("property_name"),
  type: text("type").notNull(), // rent | deposit | refund | cashback
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"), // pending | processing | completed | failed
  method: text("method"), // upi | card | netbanking | wallet
  description: text("description"),
  dueDate: text("due_date"),
  paidAt: text("paid_at"),
  receiptUrl: text("receipt_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({ createdAt: true });
export const insertPropertySchema = createInsertSchema(propertiesTable).omit({ createdAt: true });
export const insertBookingSchema = createInsertSchema(bookingsTable).omit({ createdAt: true });
export const insertPaymentSchema = createInsertSchema(paymentsTable).omit({ createdAt: true });

export type User = typeof usersTable.$inferSelect;
export type Property = typeof propertiesTable.$inferSelect;
export type Booking = typeof bookingsTable.$inferSelect;
export type Payment = typeof paymentsTable.$inferSelect;

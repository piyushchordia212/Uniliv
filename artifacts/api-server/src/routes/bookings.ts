import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { bookingsTable, propertiesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      res.status(400).json({ message: "userId is required" });
      return;
    }
    const bookings = await db.select().from(bookingsTable).where(eq(bookingsTable.userId, userId as string));
    const mapped = bookings.map(b => ({
      id: b.id,
      userId: b.userId,
      propertyId: b.propertyId,
      propertyName: b.propertyName,
      propertyAddress: b.propertyAddress,
      propertyImage: b.propertyImage,
      roomType: b.roomType,
      status: b.status,
      moveInDate: b.moveInDate,
      moveOutDate: b.moveOutDate,
      monthlyRent: Number(b.monthlyRent),
      securityDeposit: Number(b.securityDeposit),
      agreementUrl: b.agreementUrl,
      kycStatus: b.kycStatus,
      createdAt: b.createdAt.toISOString(),
    }));
    res.json(mapped);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { userId, propertyId, roomTypeId, moveInDate, moveOutDate } = req.body;
    const [property] = await db.select().from(propertiesTable).where(eq(propertiesTable.id, propertyId));
    if (!property) {
      res.status(404).json({ message: "Property not found" });
      return;
    }
    const roomTypes = property.roomTypes as any[];
    const room = roomTypes?.find(r => r.id === roomTypeId) || roomTypes?.[0];
    const id = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const [booking] = await db.insert(bookingsTable).values({
      id,
      userId,
      propertyId,
      propertyName: property.name,
      propertyAddress: property.address,
      propertyImage: (property.images as string[])[0],
      roomType: room?.type || "Single Room",
      status: "pending",
      moveInDate,
      moveOutDate,
      monthlyRent: String(room?.price || property.price),
      securityDeposit: String(Number(room?.price || property.price) * 2),
      kycStatus: "pending",
    }).returning();

    res.status(201).json({
      ...booking,
      monthlyRent: Number(booking.monthlyRent),
      securityDeposit: Number(booking.securityDeposit),
      createdAt: booking.createdAt.toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id));
    if (!booking) {
      res.status(404).json({ message: "Booking not found" });
      return;
    }
    res.json({
      ...booking,
      monthlyRent: Number(booking.monthlyRent),
      securityDeposit: Number(booking.securityDeposit),
      createdAt: booking.createdAt.toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;

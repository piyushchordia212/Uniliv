import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { paymentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      res.status(400).json({ message: "userId is required" });
      return;
    }
    const payments = await db.select().from(paymentsTable).where(eq(paymentsTable.userId, userId as string));
    const mapped = payments.map(p => ({
      id: p.id,
      userId: p.userId,
      bookingId: p.bookingId,
      propertyName: p.propertyName,
      type: p.type,
      amount: Number(p.amount),
      status: p.status,
      method: p.method,
      description: p.description,
      dueDate: p.dueDate,
      paidAt: p.paidAt,
      receiptUrl: p.receiptUrl,
      createdAt: p.createdAt.toISOString(),
    }));
    res.json(mapped);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { userId, bookingId, amount, method, type } = req.body;
    const id = `pay_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const [payment] = await db.insert(paymentsTable).values({
      id,
      userId,
      bookingId,
      type,
      amount: String(amount),
      status: "completed",
      method,
      description: type === "rent" ? "Monthly rent payment" : "Security deposit",
      paidAt: new Date().toISOString(),
    }).returning();

    res.status(201).json({
      ...payment,
      amount: Number(payment.amount),
      createdAt: payment.createdAt.toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;

import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let [user] = await db.select().from(usersTable).where(eq(usersTable.id, id));

    // Auto-create demo user
    if (!user && id === "user_demo") {
      const [created] = await db.insert(usersTable).values({
        id: "user_demo",
        name: "Arjun Sharma",
        email: "arjun.sharma@iit.ac.in",
        phone: "+91 98765 43210",
        college: "IIT Delhi",
        city: "Delhi",
        kycVerified: false,
        referralCode: "ARJUN2024",
        walletBalance: "750",
        preferences: {
          accommodationType: "pg",
          genderPreference: "male",
          budgetMin: 8000,
          budgetMax: 15000,
          preferredAmenities: ["WiFi", "AC", "Food"],
        },
      }).returning();
      user = created;
    }

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      college: user.college,
      city: user.city,
      profileImage: user.profileImage,
      kycVerified: user.kycVerified,
      referralCode: user.referralCode,
      walletBalance: Number(user.walletBalance),
      preferences: user.preferences,
      createdAt: user.createdAt.toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const [user] = await db.update(usersTable)
      .set({
        name: updates.name,
        phone: updates.phone,
        college: updates.college,
        city: updates.city,
        preferences: updates.preferences,
      })
      .where(eq(usersTable.id, id))
      .returning();

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      college: user.college,
      city: user.city,
      kycVerified: user.kycVerified,
      referralCode: user.referralCode,
      walletBalance: Number(user.walletBalance),
      preferences: user.preferences,
      createdAt: user.createdAt.toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;

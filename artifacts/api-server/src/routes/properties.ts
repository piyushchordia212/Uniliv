import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { propertiesTable } from "@workspace/db";
import { eq, and, gte, lte, like, or } from "drizzle-orm";

const router: IRouter = Router();

function mapProperty(p: typeof propertiesTable.$inferSelect) {
  return {
    id: p.id,
    name: p.name,
    type: p.type,
    city: p.city,
    locality: p.locality,
    address: p.address,
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
    gender: p.gender,
    rating: Number(p.rating),
    reviewCount: p.reviewCount,
    images: p.images as string[],
    amenities: p.amenities as string[],
    verified: p.verified,
    distanceFromCollege: p.distanceFromCollege,
    availableRooms: p.availableRooms,
    description: p.description,
    rules: p.rules as string[] | undefined,
    curfewTime: p.curfewTime,
    roomTypes: p.roomTypes,
    nearbyColleges: p.nearbyColleges as string[] | undefined,
    safetyFeatures: p.safetyFeatures as string[] | undefined,
    ownerName: p.ownerName,
    ownerPhone: p.ownerPhone,
    has360View: (p as any).has360View ?? false,
    panoramaUrl: (p as any).panoramaUrl ?? null,
  };
}

router.get("/", async (req, res) => {
  try {
    const { city, locality, type, gender, minPrice, maxPrice } = req.query;

    const conditions = [];

    if (city && city !== "all") {
      conditions.push(like(propertiesTable.city, `%${city}%`));
    }
    if (locality) {
      conditions.push(like(propertiesTable.locality, `%${locality}%`));
    }
    if (type && type !== "all") {
      conditions.push(eq(propertiesTable.type, type as string));
    }
    if (gender && gender !== "all") {
      if (gender === "co-ed") {
        conditions.push(eq(propertiesTable.gender, "co-ed"));
      } else {
        conditions.push(or(eq(propertiesTable.gender, gender as string), eq(propertiesTable.gender, "co-ed"))!);
      }
    }
    if (minPrice) {
      conditions.push(gte(propertiesTable.price, minPrice as string));
    }
    if (maxPrice) {
      conditions.push(lte(propertiesTable.price, maxPrice as string));
    }

    const properties = conditions.length > 0
      ? await db.select().from(propertiesTable).where(and(...conditions))
      : await db.select().from(propertiesTable);

    res.json(properties.map(mapProperty));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.select().from(propertiesTable).where(eq(propertiesTable.id, id));
    if (result.length === 0) {
      res.status(404).json({ error: "Property not found" });
      return;
    }
    res.json(mapProperty(result[0]));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch property" });
  }
});

router.post("/", async (req, res) => {
  try {
    const property = req.body;
    await db.insert(propertiesTable).values(property);
    res.status(201).json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create property" });
  }
});

export default router;

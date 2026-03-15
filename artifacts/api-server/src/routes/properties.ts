import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { propertiesTable } from "@workspace/db";
import { eq, and, gte, lte, like, or } from "drizzle-orm";

const router: IRouter = Router();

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

    const mapped = properties.map(p => ({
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
      matchScore: Math.floor(Math.random() * 15) + 85,
    }));

    res.json(mapped);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [property] = await db.select().from(propertiesTable).where(eq(propertiesTable.id, id));

    if (!property) {
      res.status(404).json({ message: "Property not found" });
      return;
    }

    res.json({
      id: property.id,
      name: property.name,
      type: property.type,
      city: property.city,
      locality: property.locality,
      address: property.address,
      price: Number(property.price),
      originalPrice: property.originalPrice ? Number(property.originalPrice) : undefined,
      gender: property.gender,
      rating: Number(property.rating),
      reviewCount: property.reviewCount,
      images: property.images as string[],
      amenities: property.amenities as string[],
      verified: property.verified,
      distanceFromCollege: property.distanceFromCollege,
      availableRooms: property.availableRooms,
      description: property.description,
      rules: property.rules as string[],
      curfewTime: property.curfewTime,
      roomTypes: property.roomTypes,
      nearbyColleges: property.nearbyColleges as string[],
      safetyFeatures: property.safetyFeatures as string[],
      ownerName: property.ownerName,
      ownerPhone: property.ownerPhone,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;

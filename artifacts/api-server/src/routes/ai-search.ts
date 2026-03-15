import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { propertiesTable } from "@workspace/db";
import { eq, and, gte, lte, like, or } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

interface ParsedSearchIntent {
  city?: string;
  locality?: string;
  type?: "pg" | "hostel";
  gender?: "male" | "female" | "co-ed";
  maxPrice?: number;
  amenities?: string[];
  college?: string;
  summary: string;
}

async function parseSearchIntent(query: string): Promise<ParsedSearchIntent> {
  const response = await openai.chat.completions.create({
    model: "gpt-5-mini",
    max_completion_tokens: 512,
    messages: [
      {
        role: "system",
        content: `You are a search assistant for Uniliv, a student PG/hostel booking app for Indian cities.
Extract search intent from user queries and respond ONLY with valid JSON.

Indian cities available: Delhi, Bangalore, Mumbai, Pune, Hyderabad, Chennai, Kolkata.
Property types: pg, hostel.
Gender preferences: male, female, co-ed.
Common amenities: WiFi, AC, Food, Laundry, CCTV, Gym, Parking, Geyser, Power Backup.
Common colleges: IIT Delhi, IIT Bombay, IIT Bangalore, Christ University, MIT Pune, Mithibai College, Lady Shri Ram.

Rules:
- If user mentions a college, infer the city (e.g. "IIT Delhi" -> city: "Delhi", college: "IIT Delhi")
- Map localities like "Koramangala", "Hauz Khas", "Andheri" to their cities
- Budget examples: "under 10k" -> maxPrice: 10000, "budget" -> maxPrice: 8000, "affordable" -> maxPrice: 9000
- Gender: "girls", "women", "female" -> female; "boys", "men", "male" -> male; "co-ed", "mixed" -> co-ed
- summary should be a short, friendly description of what you understood (1 sentence)

Respond with JSON only, no markdown:
{
  "city": "Delhi" | null,
  "locality": "Hauz Khas" | null,
  "type": "pg" | "hostel" | null,
  "gender": "male" | "female" | "co-ed" | null,
  "maxPrice": number | null,
  "amenities": ["WiFi", "AC"] | [],
  "college": "IIT Delhi" | null,
  "summary": "Showing PGs near IIT Delhi in Delhi"
}`,
      },
      {
        role: "user",
        content: query,
      },
    ],
  });

  const content = response.choices[0]?.message?.content?.trim() ?? "{}";
  try {
    return JSON.parse(content) as ParsedSearchIntent;
  } catch {
    return { summary: `Showing results for: ${query}` };
  }
}

router.post("/", async (req, res) => {
  try {
    const { query } = req.body as { query: string };

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      res.status(400).json({ error: "query is required" });
      return;
    }

    const intent = await parseSearchIntent(query.trim());

    const conditions = [];

    if (intent.city) {
      conditions.push(like(propertiesTable.city, `%${intent.city}%`));
    }
    if (intent.locality) {
      conditions.push(like(propertiesTable.locality, `%${intent.locality}%`));
    }
    if (intent.type) {
      conditions.push(eq(propertiesTable.type, intent.type));
    }
    if (intent.gender) {
      if (intent.gender === "co-ed") {
        conditions.push(eq(propertiesTable.gender, "co-ed"));
      } else {
        conditions.push(or(eq(propertiesTable.gender, intent.gender), eq(propertiesTable.gender, "co-ed"))!);
      }
    }
    if (intent.maxPrice) {
      conditions.push(lte(propertiesTable.price, String(intent.maxPrice)));
    }

    const properties = conditions.length > 0
      ? await db.select().from(propertiesTable).where(and(...conditions))
      : await db.select().from(propertiesTable);

    let mapped = properties.map(p => ({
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
      matchScore: 0,
    }));

    // Score based on amenities match and college proximity
    if (intent.amenities && intent.amenities.length > 0) {
      mapped = mapped.map(p => {
        const amenityMatches = intent.amenities!.filter(a =>
          p.amenities.some(pa => pa.toLowerCase().includes(a.toLowerCase()))
        ).length;
        return {
          ...p,
          matchScore: Math.min(100, 75 + amenityMatches * 5 + (p.verified ? 5 : 0)),
        };
      });
    } else {
      mapped = mapped.map(p => ({
        ...p,
        matchScore: Math.min(100, 80 + Math.floor(Math.random() * 15) + (p.verified ? 5 : 0)),
      }));
    }

    // Sort by matchScore desc, then rating
    mapped.sort((a, b) => b.matchScore - a.matchScore || b.rating - a.rating);

    res.json({
      query,
      intent,
      properties: mapped,
      total: mapped.length,
    });
  } catch (err) {
    console.error("AI search error:", err);
    res.status(500).json({ error: "AI search failed" });
  }
});

export default router;

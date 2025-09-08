import { NextRequest } from "next/server";
import db from "../../../db";
import { advocates } from "../../../db/schema";
import { sql } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search")?.toLowerCase() || "";
  const page = Number(searchParams.get("page") || 1);
  const limit = Number(searchParams.get("limit") || 10);
  const offset = (page - 1) * limit;

  // Build WHERE clause dynamically
  const whereClause = search
    ? sql`
      first_name ILIKE ${`%${search}%`} OR
      last_name ILIKE ${`%${search}%`} OR
      city ILIKE ${`%${search}%`} OR
      degree ILIKE ${`%${search}%`} OR
      specialties::text ILIKE ${`%${search}%`} OR
      CAST(years_of_experience AS TEXT) ILIKE ${`%${search}%`}
    `
    : undefined;

  // Fetch paginated results
  const results = await db
    .select()
    .from(advocates)
    .where(whereClause)
    .limit(limit)
    .offset(offset);

  // Fetch total count for pagination
  const countResult = await db
    .select({ count: sql`COUNT(*)` })
    .from(advocates)
    .where(whereClause);

  const totalResults = Number(countResult[0]?.count || 0);
  const totalPages = Math.ceil(totalResults / limit);

  return new Response(
    JSON.stringify({
      data: results,
      page,
      totalPages,
      totalResults,
    }),
    { status: 200 }
  );
}

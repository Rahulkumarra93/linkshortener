import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { linksTable, type Link } from "@/db/schema";

export async function getLinksForUser(clerkUserId: string): Promise<Link[]> {
  return getDb()
    .select()
    .from(linksTable)
    .where(eq(linksTable.clerkUserId, clerkUserId))
    .orderBy(desc(linksTable.createdAt));
}

export async function getTargetUrlByShortCode(
  shortCode: string,
): Promise<string | null> {
  const [link] = await getDb()
    .select({ originalUrl: linksTable.originalUrl })
    .from(linksTable)
    .where(eq(linksTable.shortCode, shortCode))
    .limit(1);

  return link?.originalUrl ?? null;
}

export async function createLinkForUser(input: {
  clerkUserId: string;
  originalUrl: string;
  shortCode: string;
}): Promise<Link> {
  const [link] = await getDb().insert(linksTable).values(input).returning();

  return link;
}

export async function updateLinkForUser(input: {
  id: number;
  clerkUserId: string;
  originalUrl: string;
  shortCode: string;
}): Promise<Link | undefined> {
  const [link] = await getDb()
    .update(linksTable)
    .set({ originalUrl: input.originalUrl, shortCode: input.shortCode })
    .where(
      and(
        eq(linksTable.id, input.id),
        eq(linksTable.clerkUserId, input.clerkUserId),
      ),
    )
    .returning();

  return link;
}

export async function deleteLinkForUser(input: {
  id: number;
  clerkUserId: string;
}): Promise<boolean> {
  const [link] = await getDb()
    .delete(linksTable)
    .where(
      and(
        eq(linksTable.id, input.id),
        eq(linksTable.clerkUserId, input.clerkUserId),
      ),
    )
    .returning({ id: linksTable.id });

  return Boolean(link);
}

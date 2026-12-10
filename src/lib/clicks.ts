import { profile } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDoc = {
  _id: string; // 링크 ID
  count: number;
  lastClickedAt: Date;
};

const COLLECTION = "clicks";

export function isKnownLinkId(id: string): boolean {
  return profile.links.some((link) => link.id === id);
}

export async function incrementClick(linkId: string): Promise<void> {
  const db = await getDb();
  await db
    .collection<ClickDoc>(COLLECTION)
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}

/** 링크 ID별 클릭 수. 한 번도 클릭되지 않은 링크는 0입니다. */
export async function getClickCounts(): Promise<Record<string, number>> {
  const db = await getDb();
  const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
  const stored = new Map(docs.map((doc) => [doc._id, doc.count]));
  return Object.fromEntries(
    profile.links.map((link) => [link.id, stored.get(link.id) ?? 0]),
  );
}

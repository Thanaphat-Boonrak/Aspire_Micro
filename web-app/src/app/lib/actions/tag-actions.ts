"use server";

import { fetchClient } from "@/app/lib/fetchClient";
import { Tag } from "@/app/lib/types";

export async function getTags() {
  return fetchClient<Tag[]>("/tags", "GET", { cache: "force-cache", next: { revalidate: 3600 } });
}

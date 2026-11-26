import { cacheTag } from "next/cache";
import { readContent } from "./storage";
import type { SiteContent } from "./content";

/** Cached read for the public site. The admin save action expires the "content" tag. */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag("content");
  return readContent();
}

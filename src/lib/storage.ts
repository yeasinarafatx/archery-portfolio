import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { defaultContent, type SiteContent } from "./content";

/**
 * SMART STORAGE ADAPTER
 *
 * 1. Cloud Mode (Supabase):
 *    If NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY) are set,
 *    images are uploaded to Supabase Storage and content is persisted to Supabase.
 *
 * 2. Local Fallback Mode (File System):
 *    If Supabase is not configured yet, it writes to data/content.json and public/uploads/.
 *    This allows zero-friction local development and instant testing right now.
 */

const DATA_FILE = path.join(process.cwd(), "data", "content.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const BUCKET_NAME = process.env.SUPABASE_STORAGE_BUCKET || "portfolio-assets";

function getSupabaseClient() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false },
  });
}

export async function readContent(): Promise<SiteContent> {
  const supabase = getSupabaseClient();

  // Try reading from Supabase if configured
  if (supabase) {
    try {
      // 1. Try reading from 'site_settings' table first
      const { data: dbData, error: dbError } = await supabase
        .from("site_settings")
        .select("content")
        .eq("id", "main")
        .single();

      if (!dbError && dbData?.content) {
        return { ...defaultContent, ...(dbData.content as Partial<SiteContent>) };
      }

      // 2. Fallback to Supabase Storage file
      const { data: fileData, error: fileError } = await supabase.storage
        .from(BUCKET_NAME)
        .download("content.json");

      if (!fileError && fileData) {
        const text = await fileData.text();
        return { ...defaultContent, ...(JSON.parse(text) as Partial<SiteContent>) };
      }
    } catch (err) {
      console.warn("Supabase read error, falling back to local/default:", err);
    }
  }

  // Local fallback
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return { ...defaultContent, ...(JSON.parse(raw) as Partial<SiteContent>) };
  } catch {
    return defaultContent;
  }
}

export async function writeContent(content: SiteContent): Promise<void> {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      // Try writing to table if it exists
      const { error: upsertError } = await supabase.from("site_settings").upsert({
        id: "main",
        content,
        updated_at: new Date().toISOString(),
      });

      if (!upsertError) return;

      // Otherwise write as JSON to storage bucket
      const jsonBlob = new Blob([JSON.stringify(content, null, 2)], {
        type: "application/json",
      });
      const { error: storageError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload("content.json", jsonBlob, { upsert: true });

      if (!storageError) return;
      console.warn("Supabase write fallback triggered:", storageError);
    } catch (err) {
      console.warn("Supabase write error, writing locally:", err);
    }
  }

  // Local write
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(content, null, 2), "utf8");
}

const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "application/pdf": "pdf",
};
export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25MB

/**
 * Saves an uploaded image or PDF document and returns its public URL.
 * Uploads to Supabase Storage if configured; otherwise saves to /uploads/ locally.
 */
export async function saveImage(file: File): Promise<string> {
  const ext = ALLOWED[file.type] || (file.name.endsWith(".pdf") ? "pdf" : undefined);
  if (!ext) throw new Error("Only JPG, PNG, WebP, AVIF images or PDF documents are allowed.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("File is larger than 25 MB.");

  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
  const supabase = getSupabaseClient();
  const folder = ext === "pdf" ? "documents" : "images";

  if (supabase) {
    try {
      const buffer = Buffer.from(await file.arrayBuffer());
      const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(`${folder}/${name}`, buffer, {
          contentType: file.type || (ext === "pdf" ? "application/pdf" : "application/octet-stream"),
          upsert: false,
        });

      if (!error) {
        const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(`${folder}/${name}`);
        if (data?.publicUrl) return data.publicUrl;
      } else {
        console.warn("Supabase file upload failed, falling back to local:", error);
      }
    } catch (err) {
      console.warn("Supabase upload exception:", err);
    }
  }

  // Local fallback
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}

export const saveFile = saveImage;

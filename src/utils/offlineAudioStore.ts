import { Capacitor } from "@capacitor/core";
import { buildAudioCacheKey, type OfflineAudioClipRecord } from "./audioPackUtils";
import type { TtsModelId } from "../types/history";

const DB_NAME = "chronocanvas_offline_audio_v1";
const DB_VERSION = 1;
const STORE_NAME = "clips";

export interface BundledClipMeta {
  cueId: string;
  topicId: string;
  topicTitle: string;
  chapterId: string;
  subjectId: string;
  highlightTag: string;
  text: string;
  textHash: string;
  url: string;
  mimeType: string;
  voice: string;
  model: string;
  sizeBytes: number;
  savedAt: string;
}

export interface BundledAudioManifest {
  version: number;
  voice: string;
  language: string;
  model: string;
  generatedAt: string;
  totalCuesInSyllabus: number;
  clips: Record<string, BundledClipMeta>;
}

export interface ExtendedAudioClipRecord extends OfflineAudioClipRecord {
  cueId?: string;
}

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "cacheKey" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txComplete(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function getCachedAudioClip(
  modelId: TtsModelId,
  text: string
): Promise<OfflineAudioClipRecord | null> {
  if (typeof indexedDB === "undefined") return null;
  try {
    const db = await openAudioDb();
    const key = buildAudioCacheKey(modelId, text);
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as OfflineAudioClipRecord | undefined) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function getCachedAudioClipAnyModel(
  text: string,
  cueId?: string
): Promise<OfflineAudioClipRecord | null> {
  const trimmed = text.trim();
  const flashLite = await getCachedAudioClip("gemini-3.8-flash-lite-tts", trimmed);
  if (flashLite) return flashLite;
  const flash = await getCachedAudioClip("gemini-3.8-flash-tts", trimmed);
  if (flash) return flash;
  if (typeof indexedDB === "undefined") return null;
  try {
    const all = await listAllCachedAudioClips();
    return (
      all.find(
        (c) =>
          (cueId && (c as ExtendedAudioClipRecord).cueId === cueId) ||
          c.text.trim() === trimmed
      ) ?? null
    );
  } catch {
    return null;
  }
}

export async function saveCachedAudioClip(clip: ExtendedAudioClipRecord): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  try {
    const db = await openAudioDb();
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(clip);
    await txComplete(tx);
  } catch {
    // Ignore quota or private-mode errors
  }
}

export async function saveManyAudioClips(clips: ExtendedAudioClipRecord[]): Promise<number> {
  if (clips.length === 0 || typeof indexedDB === "undefined") return 0;
  const db = await openAudioDb();
  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  for (const clip of clips) {
    store.put(clip);
  }
  await txComplete(tx);
  return clips.length;
}

export async function listAllCachedAudioClips(): Promise<OfflineAudioClipRecord[]> {
  if (typeof indexedDB === "undefined") return [];
  try {
    const db = await openAudioDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve((req.result as OfflineAudioClipRecord[]) ?? []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function deleteCachedAudioClip(cacheKey: string): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  try {
    const db = await openAudioDb();
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(cacheKey);
    await txComplete(tx);
  } catch {
    // ignore
  }
}

export async function clearAllCachedAudioClips(): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  try {
    const db = await openAudioDb();
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).clear();
    await txComplete(tx);
  } catch {
    // ignore
  }
}

export async function loadBundledAudioManifest(): Promise<BundledAudioManifest | null> {
  // Inside native Android APK (Capacitor), go straight to the bundled assets manifest.
  if (!Capacitor.isNativePlatform()) {
    try {
      const res = await fetch("/api/audio-pack/manifest", { cache: "no-store" });
      if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
        return (await res.json()) as BundledAudioManifest;
      }
    } catch {
      // fall through to static manifest
    }
  }

  try {
    const res = await fetch("/audio/manifest.json");
    if (res.ok) {
      const ct = res.headers.get("content-type") || "";
      if (!ct || ct.includes("json") || ct.includes("octet-stream") || ct.includes("text/plain")) {
        const parsed = (await res.json()) as BundledAudioManifest;
        if (parsed && typeof parsed === "object" && parsed.clips && typeof parsed.clips === "object") {
          return parsed;
        }
      }
    }
  } catch {
    // offline or absent
  }

  return null;
}

export function findBundledClip(
  manifest: BundledAudioManifest | null,
  cueId?: string,
  text?: string
): BundledClipMeta | null {
  if (!manifest?.clips) return null;
  if (cueId && manifest.clips[cueId]) {
    return manifest.clips[cueId];
  }
  const normalized = text?.trim();
  if (!normalized) return null;
  return (
    Object.values(manifest.clips).find((clip) => clip.text.trim() === normalized) ?? null
  );
}

export function toDataUri(base64: string, mimeType = "audio/wav"): string {
  if (base64.startsWith("data:")) return base64;
  return `data:${mimeType};base64,${base64}`;
}

export async function fetchUrlAsDataUri(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export const OFFLINE_CACHE_NAME = "boards2027-kore-offline-v5";

export async function pinBundledAudioForOffline(
  manifest: BundledAudioManifest,
  onProgress?: (done: number, total: number) => void
): Promise<number> {
  if (typeof caches === "undefined") return 0;
  const cache = await caches.open(OFFLINE_CACHE_NAME);
  const urls = [
    "/audio/manifest.json",
    ...Object.values(manifest.clips).map((c) => c.url),
  ];
  let pinned = 0;
  const batchSize = 8;
  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async (url) => {
        try {
          const existing = await cache.match(url, { ignoreSearch: true });
          if (!existing) {
            const res = await fetch(url);
            const ct = (res.headers.get("content-type") || "").toLowerCase();
            const isValid =
              url.endsWith(".json") ? ct.includes("json") : ct.includes("audio");
            if (res.ok && isValid) {
              await cache.put(url, res);
            }
          }
          pinned += 1;
        } catch {
          // Skip individual failed asset
        }
      })
    );
    onProgress?.(pinned, urls.length);
  }
  return pinned;
}

export async function countPinnedOfflineUrls(): Promise<number> {
  if (typeof caches === "undefined") return 0;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const keys = await cache.keys();
    return keys.filter((k) => k.url.includes("/audio/cues/")).length;
  } catch {
    return 0;
  }
}

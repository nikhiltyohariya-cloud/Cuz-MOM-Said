import type {
  DailyPyqPdfRecord,
  TopicJsonSchema,
  VaultPdfRecord,
  VoiceClipRecord,
} from "../types/command";

const DB_NAME = "boards2027_command_vault_v1";
const DB_VERSION = 2;
const STORE_TOPICS = "topics";
const STORE_AUDIO = "voiceClips";
const STORE_PDFS = "pdfs";
const STORE_DAILY_PYQ_PDFS = "dailyPyqPdfs";

function openVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_TOPICS)) {
        db.createObjectStore(STORE_TOPICS, { keyPath: "topicId" });
      }
      if (!db.objectStoreNames.contains(STORE_AUDIO)) {
        db.createObjectStore(STORE_AUDIO, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE_PDFS)) {
        db.createObjectStore(STORE_PDFS, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE_DAILY_PYQ_PDFS)) {
        db.createObjectStore(STORE_DAILY_PYQ_PDFS, { keyPath: "slotKey" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

/* ---------------- Custom Topic JSON Store ---------------- */
export async function listCustomTopicsFromDb(): Promise<TopicJsonSchema[]> {
  const db = await openVaultDb();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_TOPICS, "readonly");
    const req = tx.objectStore(STORE_TOPICS).getAll();
    req.onsuccess = () => resolve((req.result as TopicJsonSchema[]) || []);
    req.onerror = () => resolve([]);
  });
}

export async function saveCustomTopicToDb(topic: TopicJsonSchema): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_TOPICS, "readwrite");
  tx.objectStore(STORE_TOPICS).put(topic);
  await txDone(tx);
}

export async function deleteCustomTopicFromDb(topicId: string): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_TOPICS, "readwrite");
  tx.objectStore(STORE_TOPICS).delete(topicId);
  await txDone(tx);
}

export async function clearCustomTopicsFromDb(): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_TOPICS, "readwrite");
  tx.objectStore(STORE_TOPICS).clear();
  await txDone(tx);
}

/* ---------------- Kore WAV Voice Clips Store ---------------- */
export async function listVoiceClipsFromDb(): Promise<VoiceClipRecord[]> {
  const db = await openVaultDb();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_AUDIO, "readonly");
    const req = tx.objectStore(STORE_AUDIO).getAll();
    req.onsuccess = () => resolve((req.result as VoiceClipRecord[]) || []);
    req.onerror = () => resolve([]);
  });
}

export async function saveVoiceClipToDb(clip: VoiceClipRecord): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_AUDIO, "readwrite");
  tx.objectStore(STORE_AUDIO).put(clip);
  await txDone(tx);
}

export async function saveManyVoiceClipsToDb(clips: VoiceClipRecord[]): Promise<void> {
  if (clips.length === 0) return;
  const db = await openVaultDb();
  const tx = db.transaction(STORE_AUDIO, "readwrite");
  const store = tx.objectStore(STORE_AUDIO);
  for (const clip of clips) store.put(clip);
  await txDone(tx);
}

export async function deleteVoiceClipFromDb(id: string): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_AUDIO, "readwrite");
  tx.objectStore(STORE_AUDIO).delete(id);
  await txDone(tx);
}

/* ---------------- Offline PDF Vault Store ---------------- */
export async function listVaultPdfsFromDb(): Promise<VaultPdfRecord[]> {
  const db = await openVaultDb();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_PDFS, "readonly");
    const req = tx.objectStore(STORE_PDFS).getAll();
    req.onsuccess = () => {
      const items = (req.result as VaultPdfRecord[]) || [];
      items.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
      resolve(items);
    };
    req.onerror = () => resolve([]);
  });
}

export async function saveVaultPdfToDb(pdf: VaultPdfRecord): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_PDFS, "readwrite");
  tx.objectStore(STORE_PDFS).put(pdf);
  await txDone(tx);
}

export async function deleteVaultPdfFromDb(id: string): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_PDFS, "readwrite");
  tx.objectStore(STORE_PDFS).delete(id);
  await txDone(tx);
}

/* ---------------- Daily PYQ Solver PDF Store ---------------- */
export async function listDailyPyqPdfsFromDb(): Promise<DailyPyqPdfRecord[]> {
  const db = await openVaultDb();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_DAILY_PYQ_PDFS, "readonly");
    const req = tx.objectStore(STORE_DAILY_PYQ_PDFS).getAll();
    req.onsuccess = () => {
      const items = (req.result as DailyPyqPdfRecord[]) || [];
      items.sort((a, b) => a.date.localeCompare(b.date) || a.setNumber - b.setNumber);
      resolve(items);
    };
    req.onerror = () => resolve([]);
  });
}

export async function saveDailyPyqPdfToDb(pdf: DailyPyqPdfRecord): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_DAILY_PYQ_PDFS, "readwrite");
  tx.objectStore(STORE_DAILY_PYQ_PDFS).put(pdf);
  await txDone(tx);
}

export async function saveManyDailyPyqPdfsToDb(pdfs: DailyPyqPdfRecord[]): Promise<void> {
  if (pdfs.length === 0) return;
  const db = await openVaultDb();
  const tx = db.transaction(STORE_DAILY_PYQ_PDFS, "readwrite");
  const store = tx.objectStore(STORE_DAILY_PYQ_PDFS);
  for (const pdf of pdfs) store.put(pdf);
  await txDone(tx);
}

export async function deleteDailyPyqPdfFromDb(slotKey: string): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_DAILY_PYQ_PDFS, "readwrite");
  tx.objectStore(STORE_DAILY_PYQ_PDFS).delete(slotKey);
  await txDone(tx);
}

export async function clearDailyPyqPdfsFromDb(): Promise<void> {
  const db = await openVaultDb();
  const tx = db.transaction(STORE_DAILY_PYQ_PDFS, "readwrite");
  tx.objectStore(STORE_DAILY_PYQ_PDFS).clear();
  await txDone(tx);
}

/* ---------------- Binary / Base64 Helpers ---------------- */
export function parseVoicePackJson(
  rawJson: string
): { ok: true; clips: VoiceClipRecord[] } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: "Invalid JSON file format." };
  }

  const arr = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === "object" && Array.isArray((parsed as { clips?: unknown }).clips)
      ? (parsed as { clips: unknown[] }).clips
      : null;

  if (!arr || arr.length === 0) {
    return { ok: false, error: "No audio clips array found in this pack JSON." };
  }

  const clips: VoiceClipRecord[] = [];
  for (const item of arr) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const id = typeof obj.id === "string" ? obj.id.trim() : "";
    const wavBase64 =
      typeof obj.wavBase64 === "string"
        ? obj.wavBase64
        : typeof obj.audioBase64 === "string"
          ? obj.audioBase64
          : "";
    if (!id || !wavBase64) continue;
    clips.push({
      id,
      title: typeof obj.title === "string" && obj.title.trim() ? obj.title : id,
      subject: typeof obj.subject === "string" ? obj.subject : undefined,
      chapter: typeof obj.chapter === "string" ? obj.chapter : undefined,
      text: typeof obj.text === "string" ? obj.text : "",
      voice: typeof obj.voice === "string" ? obj.voice : "Kore",
      model: typeof obj.model === "string" ? obj.model : "gemini-3.1-flash-tts-preview",
      mimeType: typeof obj.mimeType === "string" ? obj.mimeType : "audio/wav",
      wavBase64,
      savedAt: typeof obj.savedAt === "string" ? obj.savedAt : new Date().toISOString(),
      source: "imported",
    });
  }

  if (clips.length === 0) {
    return { ok: false, error: "None of the entries contained valid id and WAV audio data." };
  }
  return { ok: true, clips };
}

export function base64ToBlobUrl(base64: string, mimeType: string): string {
  const clean = base64.includes(",") ? base64.split(",")[1] : base64;
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  return URL.createObjectURL(new Blob([bytes], { type: mimeType }));
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === "string" ? reader.result : "";
      const idx = res.indexOf(",");
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function estimateBase64Bytes(b64: string): number {
  const clean = b64.includes(",") ? b64.split(",")[1] : b64;
  return Math.round((clean.length * 3) / 4);
}

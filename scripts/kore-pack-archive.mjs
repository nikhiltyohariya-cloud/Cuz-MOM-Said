import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

export const DEFAULT_CUES_DIR = path.join(ROOT_DIR, "public/audio/cues");
export const DEFAULT_BUNDLES_DIR = path.join(ROOT_DIR, "public/audio/bundles");

function writeOctal(buf, offset, length, value) {
  const oct = Math.max(0, Math.floor(value)).toString(8).padStart(length - 1, "0");
  buf.write(oct, offset, length - 1, "ascii");
  buf[offset + length - 1] = 0;
}

function createUstarHeader(name, size, mtimeSec) {
  if (Buffer.byteLength(name, "utf8") > 99) {
    throw new Error(`TAR filename exceeds 99 bytes: ${name}`);
  }
  const header = Buffer.alloc(512, 0);
  header.write(name, 0, Math.min(99, Buffer.byteLength(name, "utf8")), "utf8");
  writeOctal(header, 100, 8, 0o644);
  writeOctal(header, 108, 8, 0);
  writeOctal(header, 116, 8, 0);
  writeOctal(header, 124, 12, size);
  writeOctal(header, 136, 12, mtimeSec);
  header.fill(0x20, 148, 156); // chksum placeholder spaces
  header[156] = 0x30; // '0' regular file
  header.write("ustar", 257, 5, "ascii");
  header[262] = 0;
  header.write("00", 263, 2, "ascii");

  let sum = 0;
  for (let i = 0; i < 512; i += 1) {
    sum += header[i];
  }
  const chksum = sum.toString(8).padStart(6, "0");
  header.write(chksum, 148, 6, "ascii");
  header[154] = 0;
  header[155] = 0x20;
  return header;
}

export function listBundleFiles(bundlesDir = DEFAULT_BUNDLES_DIR) {
  if (!fs.existsSync(bundlesDir)) return [];
  return fs
    .readdirSync(bundlesDir)
    .filter((f) => /^kore-pack-\d+\.tar$/i.test(f))
    .sort()
    .map((f) => path.join(bundlesDir, f));
}

export function packCuesIntoBundles(
  cuesDir = DEFAULT_CUES_DIR,
  bundlesDir = DEFAULT_BUNDLES_DIR,
  bundleCount = 10
) {
  if (!fs.existsSync(cuesDir)) {
    throw new Error(`Missing cues directory: ${cuesDir}`);
  }
  const files = fs
    .readdirSync(cuesDir)
    .filter((f) => f.endsWith(".mp3"))
    .sort();
  if (files.length === 0) {
    throw new Error(`No .mp3 files found in ${cuesDir}`);
  }

  fs.mkdirSync(bundlesDir, { recursive: true });
  for (const old of listBundleFiles(bundlesDir)) {
    fs.unlinkSync(old);
  }

  const perBundle = Math.ceil(files.length / bundleCount);
  const mtimeSec = Math.floor(Date.now() / 1000);
  const outputs = [];

  for (let b = 0; b < bundleCount; b += 1) {
    const slice = files.slice(b * perBundle, (b + 1) * perBundle);
    if (slice.length === 0) continue;
    const bundleName = `kore-pack-${String(b + 1).padStart(2, "0")}.tar`;
    const bundlePath = path.join(bundlesDir, bundleName);
    const tmpPath = `${bundlePath}.tmp`;
    const fd = fs.openSync(tmpPath, "w");
    try {
      for (const fn of slice) {
        const data = fs.readFileSync(path.join(cuesDir, fn));
        const hdr = createUstarHeader(fn, data.length, mtimeSec);
        fs.writeSync(fd, hdr);
        fs.writeSync(fd, data);
        const rem = data.length % 512;
        if (rem !== 0) {
          fs.writeSync(fd, Buffer.alloc(512 - rem, 0));
        }
      }
      fs.writeSync(fd, Buffer.alloc(1024, 0));
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(tmpPath, bundlePath);
    outputs.push({
      bundleName,
      files: slice.length,
      sizeBytes: fs.statSync(bundlePath).size,
    });
  }
  return { totalFiles: files.length, bundles: outputs };
}

export function buildBundleIndex(bundlesDir = DEFAULT_BUNDLES_DIR) {
  const index = new Map();
  const bundlePaths = listBundleFiles(bundlesDir);
  const headerBuf = Buffer.alloc(512);

  for (const bundlePath of bundlePaths) {
    const stat = fs.statSync(bundlePath);
    const fd = fs.openSync(bundlePath, "r");
    try {
      let pos = 0;
      while (pos + 512 <= stat.size) {
        const read = fs.readSync(fd, headerBuf, 0, 512, pos);
        if (read < 512) break;
        if (headerBuf.every((b) => b === 0)) break;

        const rawName = headerBuf.subarray(0, 100);
        const nulIdx = rawName.indexOf(0);
        const name = rawName.subarray(0, nulIdx >= 0 ? nulIdx : 100).toString("utf8").trim();
        const rawSize = headerBuf
          .subarray(124, 136)
          .toString("ascii")
          .replace(/\0/g, "")
          .trim();
        const size = parseInt(rawSize || "0", 8);
        const dataOffset = pos + 512;

        if (name && Number.isFinite(size) && size >= 0 && dataOffset + size <= stat.size) {
          index.set(path.basename(name), { bundlePath, offset: dataOffset, size });
        }

        const padded = Math.ceil(size / 512) * 512;
        pos = dataOffset + padded;
      }
    } finally {
      fs.closeSync(fd);
    }
  }
  return index;
}

export function readBundledEntry(entry, start = 0, end = entry.size - 1) {
  const safeStart = Math.max(0, start);
  const safeEnd = Math.min(entry.size - 1, end);
  const length = Math.max(0, safeEnd - safeStart + 1);
  const buf = Buffer.alloc(length);
  if (length === 0) return buf;
  const fd = fs.openSync(entry.bundlePath, "r");
  try {
    fs.readSync(fd, buf, 0, length, entry.offset + safeStart);
  } finally {
    fs.closeSync(fd);
  }
  return buf;
}

export function unpackBundlesToDir(bundlesDir = DEFAULT_BUNDLES_DIR, outDir = DEFAULT_CUES_DIR) {
  const index = buildBundleIndex(bundlesDir);
  if (index.size === 0) {
    throw new Error(`No Kore audio entries found in bundles at ${bundlesDir}`);
  }
  fs.mkdirSync(outDir, { recursive: true });
  let extracted = 0;
  let skipped = 0;
  for (const [fileName, entry] of index.entries()) {
    const dest = path.join(outDir, fileName);
    if (fs.existsSync(dest) && fs.statSync(dest).size === entry.size) {
      skipped += 1;
      continue;
    }
    const buf = readBundledEntry(entry);
    fs.writeFileSync(dest, buf);
    extracted += 1;
  }
  return { total: index.size, extracted, skipped, outDir };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const cmd = process.argv[2] || "verify";
  const outArg = process.argv.find((a) => a.startsWith("--out="));
  const outDir = outArg ? path.resolve(ROOT_DIR, outArg.slice("--out=".length)) : DEFAULT_CUES_DIR;

  if (cmd === "pack") {
    const res = packCuesIntoBundles();
    console.log(JSON.stringify(res, null, 2));
  } else if (cmd === "unpack") {
    const res = unpackBundlesToDir(DEFAULT_BUNDLES_DIR, outDir);
    console.log(JSON.stringify(res, null, 2));
  } else if (cmd === "verify") {
    const index = buildBundleIndex();
    console.log(JSON.stringify({ bundles: listBundleFiles().length, totalEntries: index.size }));
  } else {
    console.error(`Unknown command: ${cmd}`);
    process.exit(1);
  }
}

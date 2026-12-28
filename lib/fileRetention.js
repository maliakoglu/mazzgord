export const FILE_RETENTION_MS = 90 * 24 * 60 * 60 * 1000;

export function getRetentionUntil(from = new Date()) {
  const timestamp = from instanceof Date ? from.getTime() : new Date(from).getTime();
  if (!Number.isFinite(timestamp)) {
    throw new TypeError("Invalid retention start date");
  }
  return new Date(timestamp + FILE_RETENTION_MS).toISOString();
}

function parseTimestamp(value) {
  if (value == null || value === "") return null;
  const timestamp = value instanceof Date ? value.getTime() : Date.parse(String(value));
  return Number.isFinite(timestamp) ? timestamp : null;
}

export function getFileExpirationTime(objectHead) {
  const metadata = objectHead?.customMetadata || {};
  const explicitExpiration = parseTimestamp(metadata.retention_until);
  if (explicitExpiration !== null) return explicitExpiration;

  // Legacy objects may have an upload/delivery timestamp but no explicit expiry.
  const baseTime = parseTimestamp(metadata.delivered_at)
    ?? parseTimestamp(metadata.uploaded_at)
    ?? parseTimestamp(objectHead?.uploaded);
  return baseTime === null ? null : baseTime + FILE_RETENTION_MS;
}

export async function purgeExpiredFiles(bucket, prefixes, now = new Date()) {
  const nowTimestamp = now instanceof Date ? now.getTime() : new Date(now).getTime();
  if (!Number.isFinite(nowTimestamp)) {
    throw new TypeError("Invalid cleanup date");
  }

  let deleted = 0;
  for (const prefix of prefixes) {
    let cursor;
    do {
      const list = await bucket.list({ prefix, cursor, limit: 1000 });
      for (const item of list.objects) {
        const objectHead = await bucket.head(item.key);
        if (!objectHead) continue;
        const expiresAt = getFileExpirationTime(objectHead);
        if (expiresAt !== null && nowTimestamp >= expiresAt) {
          await bucket.delete(item.key);
          deleted++;
        }
      }
      cursor = list.truncated ? list.cursor : undefined;
    } while (cursor);
  }
  return deleted;
}

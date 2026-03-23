const cache = new Map();

export function cacheGet(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expires) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

export function cacheSet(key, value, ttlSec = 60) {
  cache.set(key, { value, expires: Date.now() + ttlSec * 1000 });
}

export function cacheClear() {
  cache.clear();
}

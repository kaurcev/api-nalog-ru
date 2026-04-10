class MemoryCache {
  constructor(defaultTtlSeconds = 3600) {
    this.store = new Map();
    this.defaultTtl = defaultTtlSeconds * 1000;
  }

  get(key) {
    const item = this.store.get(key);
    if (!item) return null;
    if (Date.now() > item.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return item.value;
  }

  set(key, value, ttlSeconds) {
    const ttl = ttlSeconds ? ttlSeconds * 1000 : this.defaultTtl;
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttl
    });
  }
}

module.exports = new MemoryCache(Number(process.env.CACHE_TTL_SECONDS) || 3600);

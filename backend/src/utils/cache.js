const { createClient } = require('redis');

class CacheService {
  constructor() {
    this.defaultTtl = Number(process.env.CACHE_TTL_SECONDS) || 3600;
    this.fallbackStore = new Map();
    this.isRedisReady = false;
    this.client = null;

    if (process.env.REDIS_URL) {
      this.initRedis(process.env.REDIS_URL);
    }
  }

  async initRedis(url) {
    try {
      this.client = createClient({
        url,
        socket: {
          reconnectStrategy: (retries) => Math.min(retries * 200, 3000)
        }
      });

      this.client.on('error', (err) => {
        if (this.isRedisReady) {
          console.error('[Redis Error]:', err.message);
        }
        this.isRedisReady = false;
      });

      this.client.on('ready', () => {
        console.log('[Redis] Подключение установлено');
        this.isRedisReady = true;
      });

      await this.client.connect();
    } catch (err) {
      console.warn('[Redis] Не удалось подключиться, используется in-memory кэш:', err.message);
      this.isRedisReady = false;
    }
  }

  async get(key) {
    if (this.isRedisReady && this.client) {
      try {
        const raw = await this.client.get(key);
        return raw ? JSON.parse(raw) : null;
      } catch (err) {
        console.error('[Redis Get Error]:', err.message);
      }
    }

    const item = this.fallbackStore.get(key);
    if (!item) return null;
    if (Date.now() > item.expiresAt) {
      this.fallbackStore.delete(key);
      return null;
    }
    return item.value;
  }

  async set(key, value, ttlSeconds = this.defaultTtl) {
    if (this.isRedisReady && this.client) {
      try {
        await this.client.set(key, JSON.stringify(value), { EX: ttlSeconds });
        return;
      } catch (err) {
        console.error('[Redis Set Error]:', err.message);
      }
    }

    this.fallbackStore.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000
    });
  }

  async disconnect() {
    if (this.client && this.isRedisReady) {
      await this.client.quit();
    }
  }
}

module.exports = new CacheService();

const cache = require('../utils/cache');

const FNS_BASE_URL = ['https://', 'egrul.nalog.ru'].join('');
const REQUEST_TIMEOUT_MS = Number(process.env.FNS_TIMEOUT_MS) || 10000;

class NalogService {
  static async fetchWithTimeout(url, options = {}) {
    return fetch(url, {
      ...options,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
  }

  static async searchCompanies(companyName, region = '', page = '') {
    const normalizedQuery = companyName.trim().toLowerCase();
    const cacheKey = `fns:search:${normalizedQuery}:${region}:${page}`;

    const cached = await cache.get(cacheKey);
    if (cached) {
      return { ...cached, _cached: true };
    }

    const bodyParams = new URLSearchParams();
    bodyParams.append('query', companyName.trim());
    if (region) bodyParams.append('region', region);
    if (page) bodyParams.append('page', String(page));
    bodyParams.append('PreventChromeAutocomplete', '');

    let firstResponse;
    try {
      firstResponse = await this.fetchWithTimeout(`${FNS_BASE_URL}/`, {
        method: 'POST',
        headers: {
          accept: 'application/json, text/javascript, */*; q=0.01',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Referer: `${FNS_BASE_URL}/index.html`
        },
        body: bodyParams.toString()
      });
    } catch (err) {
      const gatewayErr = new Error('Сервер ФНС не отвечает или превышен таймаут ожидания');
      gatewayErr.statusCode = 504;
      throw gatewayErr;
    }

    if (!firstResponse.ok) {
      const err = new Error(`Ошибка первичного запроса ФНС: HTTP ${firstResponse.status}`);
      err.statusCode = 502;
      throw err;
    }

    const firstData = await firstResponse.json();
    if (firstData.captchaRequired) {
      const err = new Error('Требуется ввод CAPTCHA на стороне ФНС. Повторите запрос позже');
      err.statusCode = 429;
      throw err;
    }

    const token = firstData.t;
    if (!token) {
      const err = new Error('ФНС вернула пустой токен поиска');
      err.statusCode = 502;
      throw err;
    }

    const timestamp = Date.now();
    let secondResponse;
    try {
      secondResponse = await this.fetchWithTimeout(
        `${FNS_BASE_URL}/search-result/${token}?r=${timestamp}&_=${timestamp}`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            Referer: `${FNS_BASE_URL}/index.html`
          }
        }
      );
    } catch (err) {
      const gatewayErr = new Error('Таймаут при получении результатов поиска из ФНС');
      gatewayErr.statusCode = 504;
      throw gatewayErr;
    }

    if (!secondResponse.ok) {
      const err = new Error(`Ошибка получения результатов ФНС: HTTP ${secondResponse.status}`);
      err.statusCode = 502;
      throw err;
    }

    const result = await secondResponse.json();
    await cache.set(cacheKey, result);
    return { ...result, _cached: false };
  }
}

module.exports = NalogService;

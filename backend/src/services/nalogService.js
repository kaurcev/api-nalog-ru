const cache = require('../utils/cache');

const FNS_BASE_URL = 'https://egrul.nalog.ru';

class NalogService {
  static async searchCompanies(companyName, region = '', page = '') {
    const cacheKey = `search:${companyName.toLowerCase()}:${region}:${page}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const bodyParams = new URLSearchParams();
    bodyParams.append('query', companyName);
    if (region) bodyParams.append('region', region);
    if (page) bodyParams.append('page', page);
    bodyParams.append('PreventChromeAutocomplete', '');

    const firstResponse = await fetch(`${FNS_BASE_URL}/`, {
      method: 'POST',
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
        Referer: `${FNS_BASE_URL}/index.html`
      },
      body: bodyParams.toString()
    });

    if (!firstResponse.ok) {
      throw new Error(`Ошибка первичного запроса ФНС: ${firstResponse.status}`);
    }

    const firstData = await firstResponse.json();
    if (firstData.captchaRequired) {
      const err = new Error('Требуется ввод CAPTCHA на стороне ФНС');
      err.statusCode = 429;
      throw err;
    }

    const token = firstData.t;
    const timestamp = Date.now();
    const secondResponse = await fetch(
      `${FNS_BASE_URL}/search-result/${token}?r=${timestamp}&_=${timestamp}`,
      {
        headers: { Referer: `${FNS_BASE_URL}/index.html` }
      }
    );

    if (!secondResponse.ok) {
      throw new Error(`Ошибка получения результатов ФНС: ${secondResponse.status}`);
    }

    const result = await secondResponse.json();
    cache.set(cacheKey, result);
    return result;
  }
}

module.exports = NalogService;

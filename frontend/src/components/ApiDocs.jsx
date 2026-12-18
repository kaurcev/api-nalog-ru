import React, { useState, useEffect } from 'react';
import { fetchRegions } from '../api/fnsApi';

const ApiDocs = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [regions, setRegions] = useState([]);

  useEffect(() => {
    fetchRegions()
      .then(setRegions)
      .catch(() => setRegions([]));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Документация REST API</h1>
      </div>

      <div className="tabs-row">
        <button
          type="button"
          className={`btn ${activeTab === 'search' ? '' : 'btn-secondary'}`}
          onClick={() => setActiveTab('search')}
        >
          Поиск компаний
        </button>
        <button
          type="button"
          className={`btn ${activeTab === 'regions' ? '' : 'btn-secondary'}`}
          onClick={() => setActiveTab('regions')}
        >
          Список регионов
        </button>
        <button
          type="button"
          className={`btn ${activeTab === 'examples' ? '' : 'btn-secondary'}`}
          onClick={() => setActiveTab('examples')}
        >
          Примеры запросов
        </button>
      </div>

      {activeTab === 'search' && (
        <div className="docs-panel">
          <h3>Поиск сведений в ЕГРЮЛ / ЕГРИП</h3>
          <p>
            <strong>Endpoint:</strong> POST {window.location.origin}/api/search
          </p>

          <h4>Параметры тела запроса (JSON)</h4>
          <ul>
            <li><strong>companyName</strong> (обязательный) — наименование организации, ФИО ИП, ИНН или ОГРН</li>
            <li><strong>region</strong> (опциональный) — двухзначный код региона РФ</li>
            <li><strong>page</strong> (опциональный) — номер страницы выдачи</li>
          </ul>

          <h4>Коды ответов HTTP</h4>
          <ul>
            <li><strong>200</strong> — Успешный ответ с массивом записей</li>
            <li><strong>400</strong> — Не передан обязательный параметр companyName</li>
            <li><strong>429</strong> — Превышен лимит запросов или ФНС запросила CAPTCHA</li>
            <li><strong>502 / 504</strong> — Ошибка или таймаут шлюза ФНС</li>
          </ul>
        </div>
      )}

      {activeTab === 'regions' && (
        <div className="docs-panel">
          <h3>Справочник регионов РФ</h3>
          <p style={{ marginBottom: '12px' }}>
            <strong>Endpoint:</strong> GET {window.location.origin}/api/regions
          </p>

          <table>
            <thead>
              <tr>
                <th style={{ width: '90px' }}>Код</th>
                <th>Наименование субъекта</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region, idx) => (
                <tr key={`${region.code}-${idx}`}>
                  <td>{region.code || '—'}</td>
                  <td>{region.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'examples' && (
        <div className="docs-panel">
          <h3>Примеры интеграции (JavaScript)</h3>
          <pre>{`fetch('${window.location.origin}/api/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    companyName: "7736207543",
    region: "77"
  })
})
  .then((res) => res.json())
  .then((data) => console.log(data));`}</pre>
        </div>
      )}
    </div>
  );
};

export default ApiDocs;

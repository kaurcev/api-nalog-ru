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
      <h2>Документация API</h2>

      <div className="row">
        <button onClick={() => setActiveTab('search')}>Поиск компаний</button>
        <button onClick={() => setActiveTab('regions')}>Список регионов</button>
        <button onClick={() => setActiveTab('examples')}>Примеры запросов</button>
      </div>

      {activeTab === 'search' && (
        <div>
          <h3>Поиск компаний</h3>
          <p><strong>Endpoint:</strong> POST {window.location.origin}/api/search</p>
          <h4>Параметры запроса (JSON):</h4>
          <ul>
            <li><strong>companyName</strong> (обязательный) — название компании или ИНН</li>
            <li><strong>region</strong> (опциональный) — код региона для фильтрации</li>
            <li><strong>page</strong> (опциональный) — номер страницы</li>
          </ul>
          <h4>Коды ответов:</h4>
          <ul>
            <li><strong>200</strong> — Успешный ответ</li>
            <li><strong>400</strong> — Не передан параметр companyName</li>
            <li><strong>429</strong> — ФНС запросила CAPTCHA</li>
            <li><strong>500</strong> — Ошибка сервера</li>
          </ul>
        </div>
      )}

      {activeTab === 'regions' && (
        <div>
          <h3>Список регионов РФ</h3>
          <p><strong>Endpoint:</strong> GET {window.location.origin}/api/regions</p>
          <table>
            <thead>
              <tr>
                <th>Код</th>
                <th>Регион</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region, idx) => (
                <tr key={`${region.code}-${idx}`}>
                  <td>{region.code || '(все)'}</td>
                  <td>{region.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'examples' && (
        <div>
          <h3>Примеры запросов</h3>
          <pre>{`fetch('${window.location.origin}/api/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ companyName: "Яндекс", region: "77" })
}).then(res => res.json()).then(console.log);`}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ApiDocs;

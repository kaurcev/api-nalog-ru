import React, { useState } from 'react';

const CompanyItem = ({ company }) => {
  const [copiedField, setCopiedField] = useState(null);

  const getDirectorName = (directorString) => {
    if (!directorString) return 'Не указан';
    return directorString.replace(/^(ДИРЕКТОР|ГЕНЕРАЛЬНЫЙ ДИРЕКТОР):\s*/i, '');
  };

  const handleCopy = (text, field) => {
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const entityType = company.k === 'ul' ? 'Юридическое лицо' : 'Индивидуальный предприниматель';

  return (
    <article className="company-card">
      <div className="company-card-head">
        <h3>{company.n || company.c || 'Наименование не указано'}</h3>
        <span className="badge">{entityType}</span>
      </div>

      <div className="company-grid">
        <div className="detail-item">
          <span className="label">Краткое наименование</span>
          <span className="value">{company.c || '—'}</span>
        </div>

        <div
          className={`detail-item ${company.i ? 'copyable' : ''}`}
          onClick={() => handleCopy(company.i, 'inn')}
          title="Нажмите, чтобы скопировать ИНН"
        >
          <span className="label">
            ИНН {copiedField === 'inn' && <span className="copy-tag">Скопировано</span>}
          </span>
          <span className="value">{company.i || '—'}</span>
        </div>

        <div
          className={`detail-item ${company.o ? 'copyable' : ''}`}
          onClick={() => handleCopy(company.o, 'ogrn')}
          title="Нажмите, чтобы скопировать ОГРН"
        >
          <span className="label">
            {company.k === 'ul' ? 'ОГРН' : 'ОГРНИП'}{' '}
            {copiedField === 'ogrn' && <span className="copy-tag">Скопировано</span>}
          </span>
          <span className="value">{company.o || '—'}</span>
        </div>

        <div
          className={`detail-item ${company.p ? 'copyable' : ''}`}
          onClick={() => handleCopy(company.p, 'kpp')}
          title="Нажмите, чтобы скопировать КПП"
        >
          <span className="label">
            КПП {copiedField === 'kpp' && <span className="copy-tag">Скопировано</span>}
          </span>
          <span className="value">{company.p || '—'}</span>
        </div>

        <div className="detail-item">
          <span className="label">Дата регистрации</span>
          <span className="value">{company.r || '—'}</span>
        </div>

        <div className="detail-item">
          <span className="label">Дата прекращения</span>
          <span className="value">{company.e || 'Действующее'}</span>
        </div>

        <div className="detail-item">
          <span className="label">Руководитель</span>
          <span className="value">{getDirectorName(company.g)}</span>
        </div>

        <div className="detail-item">
          <span className="label">Регион</span>
          <span className="value">{company.rn || '—'}</span>
        </div>
      </div>
    </article>
  );
};

export default CompanyItem;

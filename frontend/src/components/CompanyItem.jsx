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

  return (
    <div className="company">
      <h3>{company.n || company.c || 'Название не указано'}</h3>
      <div className="details">
        <div className="detail-row">
          <span className="label">Краткое название:</span>
          <span className="value">{company.c || 'Не указано'}</span>
        </div>
        <div className="detail-row" onClick={() => handleCopy(company.i, 'inn')} style={{ cursor: 'pointer' }}>
          <span className="label">ИНН {copiedField === 'inn' ? '(Скопировано)' : ''}:</span>
          <span className="value">{company.i || 'Не указан'}</span>
        </div>
        <div className="detail-row" onClick={() => handleCopy(company.o, 'ogrn')} style={{ cursor: 'pointer' }}>
          <span className="label">ОГРН {copiedField === 'ogrn' ? '(Скопировано)' : ''}:</span>
          <span className="value">{company.o || 'Не указан'}</span>
        </div>
        <div className="detail-row">
          <span className="label">КПП:</span>
          <span className="value">{company.p || 'Не указан'}</span>
        </div>
        <div className="detail-row">
          <span className="label">Дата регистрации:</span>
          <span className="value">{company.r || 'Не указана'}</span>
        </div>
        <div className="detail-row">
          <span className="label">Руководитель:</span>
          <span className="value">{getDirectorName(company.g)}</span>
        </div>
        <div className="detail-row">
          <span className="label">Регион:</span>
          <span className="value">{company.rn || 'Не указан'}</span>
        </div>
        <div className="detail-row">
          <span className="label">Тип:</span>
          <span className="value">{company.k === 'ul' ? 'Юридическое лицо' : 'Индивидуальный предприниматель'}</span>
        </div>
      </div>
    </div>
  );
};

export default CompanyItem;

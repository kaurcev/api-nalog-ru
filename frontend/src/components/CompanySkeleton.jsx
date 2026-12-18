import React from 'react';

const CompanySkeleton = ({ count = 4 }) => {
  return (
    <div className="companies-list" aria-busy="true" aria-label="Загрузка сведений">
      {Array.from({ length: count }).map((_, cardIdx) => (
        <div key={cardIdx} className="company-card">
          <div className="company-card-head">
            <div className="skeleton-block skeleton-title" />
            <div className="skeleton-block skeleton-badge" />
          </div>
          <div className="company-grid">
            {Array.from({ length: 8 }).map((__, fieldIdx) => (
              <div key={fieldIdx} className="detail-item">
                <div className="skeleton-block skeleton-label" />
                <div className="skeleton-block skeleton-value" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CompanySkeleton;

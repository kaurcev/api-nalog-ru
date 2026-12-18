import React from 'react';
import CompanyItem from './CompanyItem';
import CompanySkeleton from './CompanySkeleton';

const ResultsList = ({ results, loading, hasSearched }) => {
  if (loading) {
    return <CompanySkeleton count={4} />;
  }

  if (hasSearched && results.length === 0) {
    return (
      <div className="empty-state">
        По указанному запросу сведения в ЕГРЮЛ и ЕГРИП не найдены.
      </div>
    );
  }

  if (results.length === 0) {
    return null;
  }

  return (
    <div className="companies-list">
      {results.map((company, index) => (
        <CompanyItem
          key={`${company.i}-${company.o}-${index}`}
          company={company}
        />
      ))}
    </div>
  );
};

export default ResultsList;

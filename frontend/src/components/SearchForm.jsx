import React from 'react';

const SearchForm = ({
  onSubmit,
  companyName,
  setCompanyName,
  loading,
  regions,
  selectedRegion,
  onRegionChange
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(companyName, 1, selectedRegion);
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
        placeholder="Наименование организации, ФИО ИП, ИНН или ОГРН"
        disabled={loading}
      />

      <select
        value={selectedRegion}
        onChange={(e) => onRegionChange(e.target.value)}
        disabled={loading}
      >
        {regions.map((region, idx) => (
          <option key={`${region.code}-${idx}`} value={region.code}>
            {region.name}
          </option>
        ))}
      </select>

      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Поиск...' : 'Найти'}
      </button>
    </form>
  );
};

export default SearchForm;


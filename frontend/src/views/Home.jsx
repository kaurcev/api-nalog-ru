import React, { useState, useEffect } from 'react';
import { useAppContext } from '../Application';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchForm from '../components/SearchForm';
import ResultsList from '../components/ResultsList';
import Pagination from '../components/Pagination';
import { fetchRegions, searchCompanies } from '../api/fnsApi';

export default function HomeView() {
  const { setTitle } = useAppContext();

  const [companyName, setCompanyName] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [regions, setRegions] = useState([]);
  const [results, setResults] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle('Поиск информации о компаниях');
    fetchRegions()
      .then(setRegions)
      .catch((err) => console.error('Ошибка загрузки регионов:', err));
  }, [setTitle]);

  const handleSearch = async (searchTerm, page = 1, region = selectedRegion) => {
    if (!searchTerm.trim()) {
      setError('Введите название компании или ИНН');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await searchCompanies({ companyName: searchTerm, region, page });
      setResults(data.data || []);
      setCurrentPage(page);
      setTotalPages(Math.max(1, Math.ceil((data.total || 0) / 20)));
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main>
        <h1 className="nomarg">Поиск информации о компаниях</h1>
        <SearchForm
          onSubmit={handleSearch}
          companyName={companyName}
          setCompanyName={setCompanyName}
          loading={loading}
          regions={regions}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
        />

        {error && <div className="error-message">{error}</div>}

        <ResultsList results={results} loading={loading} />

        {results.length > 0 && totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPrevPage={() => handleSearch(companyName, currentPage - 1)}
            onNextPage={() => handleSearch(companyName, currentPage + 1)}
          />
        )}
      </main>
      <Footer />
    </>
  );
}

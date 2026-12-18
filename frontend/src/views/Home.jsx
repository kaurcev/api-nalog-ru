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
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle('Поиск сведений ЕГРЮЛ/ЕГРИП');
    fetchRegions()
      .then(setRegions)
      .catch((err) => console.error('Ошибка загрузки регионов:', err));
  }, [setTitle]);

  const handleSearch = async (searchTerm, page = 1, region = selectedRegion) => {
    if (!searchTerm.trim()) {
      setError('Укажите наименование организации, ФИО ИП, ИНН или ОГРН');
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const data = await searchCompanies({ companyName: searchTerm, region, page });
      const rows = data.data || [];
      const total = data.total || rows.length;

      setResults(rows);
      setTotalCount(total);
      setCurrentPage(page);
      setTotalPages(Math.max(1, Math.ceil(total / 20)));
    } catch (err) {
      setError(err.message);
      setResults([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main>
        <div className="page-header">
          <h1>Поиск сведений в реестре ФНС</h1>
          {hasSearched && !loading && !error && (
            <span className="meta-count">Найдено записей: {totalCount}</span>
          )}
        </div>

        <SearchForm
          onSubmit={handleSearch}
          companyName={companyName}
          setCompanyName={setCompanyName}
          loading={loading}
          regions={regions}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
        />

        {error && <div className="error-banner">{error}</div>}

        <ResultsList
          results={results}
          loading={loading}
          hasSearched={hasSearched}
        />

        {!loading && results.length > 0 && totalPages > 1 && (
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

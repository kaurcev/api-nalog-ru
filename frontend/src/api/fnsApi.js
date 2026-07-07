export async function fetchRegions() {
  const response = await fetch('/api/regions');
  if (!response.ok) {
    throw new Error('Не удалось загрузить список регионов');
  }
  return response.json();
}

export async function searchCompanies({ companyName, region = '', page = 1 }) {
  const response = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ companyName, region, page })
  });

  const data = await response.json();
  if (!response.ok || !data.status) {
    throw new Error(data.message || 'Ошибка при выполнении поиска');
  }
  return data;
}

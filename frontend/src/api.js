// Every call to the backend goes through this file.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function request(path, method = 'GET', body) {
  const res = await fetch(`${API_URL}/api/pets${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  // Pass the server's own message on to the page.
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getPets = (species) => request(species ? `?species=${species}` : '');
export const getStats = () => request('/stats');
export const addPet = (pet) => request('', 'POST', pet);
export const updatePet = (id, changes) => request(`/${id}`, 'PATCH', changes);
export const deletePet = (id) => request(`/${id}`, 'DELETE');

import { useCallback, useEffect, useState } from 'react';
import * as api from './api.js';
import PetForm from './PetForm.jsx';
import PetCard from './PetCard.jsx';

const FILTERS = ['All', 'Cat', 'Dog', 'Rabbit', 'Bird'];

export default function App() {
  const [pets, setPets] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState('All');
  const [editing, setEditing] = useState(null); // the pet being edited
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Get the list and the counters from the API.
  const load = useCallback(async () => {
    try {
      const [list, counts] = await Promise.all([
        api.getPets(filter === 'All' ? '' : filter),
        api.getStats(),
      ]);
      setPets(list);
      setStats(counts);
      setError('');
    } catch (err) {
      setError(`Could not load pets: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  async function save(pet) {
    if (editing) await api.updatePet(editing.id, pet);
    else await api.addPet(pet);
    setEditing(null);
    await load();
  }

  // For Adopt and Delete: run the action, show any error, refresh the page data.
  async function run(action) {
    try {
      await action();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function edit(pet) {
    setEditing(pet);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function remove(pet) {
    if (!window.confirm(`Are you sure you want to delete ${pet.name}?`)) return;
    if (editing?.id === pet.id) setEditing(null);
    run(() => api.deletePet(pet.id));
  }

  return (
    <main>
      <h1>Pet Shelter</h1>

      {stats && (
        <section className="counters">
          <div><strong>{stats.total}</strong> Total</div>
          <div><strong>{stats.available}</strong> Available</div>
          <div><strong>{stats.adopted}</strong> Adopted</div>
        </section>
      )}

      {/* key makes React rebuild the form when we switch which pet we edit */}
      <PetForm key={editing?.id ?? 'new'} pet={editing} onSave={save} onCancel={() => setEditing(null)} />

      <nav className="filters">
        {FILTERS.map((f) => (
          <button key={f} className={f === filter ? 'primary' : ''} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </nav>

      {loading && <p>Loading...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && pets.length === 0 && <p>No pets found</p>}

      <section className="grid">
        {pets.map((pet) => (
          <PetCard
            key={pet.id}
            pet={pet}
            onAdopt={(p) => run(() => api.updatePet(p.id, { status: 'Adopted' }))}
            onEdit={edit}
            onDelete={remove}
          />
        ))}
      </section>
    </main>
  );
}

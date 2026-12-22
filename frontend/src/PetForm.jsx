import { useState } from 'react';

const SPECIES = ['Cat', 'Dog', 'Rabbit', 'Bird'];
const EMPTY = { name: '', species: 'Cat', age: '', arrivalDate: '', notes: '' };

// Today as YYYY-MM-DD in the user's own time zone.
const today = () => new Date().toLocaleDateString('en-CA');

// Check the data before sending it. Returns a message, or '' if all is well.
function check(form) {
  if (!form.name.trim()) return 'Name is required';
  const age = Number(form.age);
  if (form.age !== '' && !(Number.isInteger(age) && age >= 0 && age <= 30)) {
    return 'Age must be a whole number from 0 to 30';
  }
  if (form.arrivalDate > today()) return 'Arrival date cannot be in the future';
  return '';
}

// pet = null means "add a new pet", otherwise we are editing that pet.
export default function PetForm({ pet, onSave, onCancel }) {
  const [form, setForm] = useState(
    pet
      ? {
          name: pet.name,
          species: pet.species,
          age: pet.age ?? '',
          arrivalDate: pet.arrivalDate ?? '',
          notes: pet.notes ?? '',
        }
      : EMPTY
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const problem = check(form);
    if (problem) return setError(problem);

    setError('');
    setSaving(true);
    try {
      await onSave({
        name: form.name,
        species: form.species,
        age: form.age === '' ? null : Number(form.age),
        arrivalDate: form.arrivalDate || null,
        notes: form.notes,
      });
      setForm(EMPTY);
    } catch (err) {
      setError(err.message); // for example the API's 400 message
    } finally {
      setSaving(false);
    }
  }

  return (
    // noValidate: we show our own messages instead of the browser's pop-ups.
    <form className="pet-form" onSubmit={submit} noValidate>
      <h2>{pet ? `Edit ${pet.name}` : 'Add a pet'}</h2>
      <label>
        Name
        <input name="name" value={form.name} onChange={change} />
      </label>
      <label>
        Species
        <select name="species" value={form.species} onChange={change}>
          {SPECIES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>
        Age (years)
        <input name="age" type="number" min="0" max="30" value={form.age} onChange={change} />
      </label>
      <label>
        Arrival date
        <input name="arrivalDate" type="date" max={today()} value={form.arrivalDate} onChange={change} />
      </label>
      <label className="wide">
        Notes
        <textarea name="notes" rows="2" value={form.notes} onChange={change} />
      </label>
      {error && <p className="error wide" role="alert">{error}</p>}
      <div className="actions wide">
        <button type="submit" className="primary" disabled={saving}>
          {saving ? 'Saving...' : pet ? 'Save changes' : 'Add pet'}
        </button>
        {pet && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

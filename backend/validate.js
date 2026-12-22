const SPECIES = ['Cat', 'Dog', 'Rabbit', 'Bird'];
const STATUSES = ['Available', 'Adopted'];

// Today's date as YYYY-MM-DD in Pakistan (the Render server clock is in UTC).
function today() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Karachi' });
}

// True only for a real calendar date written as YYYY-MM-DD (rejects 2026-02-30).
function isRealDate(text) {
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

// Checks a request body.
// partial = false for POST (name and species required), true for PATCH.
// Returns { error } or { data }, where data uses the database column names.
function validatePet(body = {}, partial = false) {
  const { name, species, age, arrivalDate, status, notes } = body;
  const data = {};

  if (!partial || name !== undefined) {
    if (typeof name !== 'string' || name.trim() === '') return { error: 'Name is required' };
    data.name = name.trim();
  }

  if (!partial || species !== undefined) {
    if (!SPECIES.includes(species)) {
      return { error: 'Species must be one of: Cat, Dog, Rabbit, Bird' };
    }
    data.species = species;
  }

  // age, arrivalDate and notes are optional. null means "leave it empty".
  if (age !== undefined) {
    if (age !== null && !(Number.isInteger(age) && age >= 0 && age <= 30)) {
      return { error: 'Age must be a whole number from 0 to 30' };
    }
    data.age = age;
  }

  if (arrivalDate !== undefined) {
    if (arrivalDate !== null) {
      if (!isRealDate(arrivalDate)) return { error: 'Arrival date must look like YYYY-MM-DD' };
      if (arrivalDate > today()) return { error: 'Arrival date cannot be in the future' };
    }
    data.arrival_date = arrivalDate;
  }

  if (status !== undefined) {
    if (!STATUSES.includes(status)) return { error: 'Status must be Available or Adopted' };
    data.status = status;
  }

  if (notes !== undefined) {
    if (notes !== null && typeof notes !== 'string') return { error: 'Notes must be text' };
    data.notes = notes === null ? '' : notes.trim();
  }

  return { data };
}

module.exports = { validatePet };

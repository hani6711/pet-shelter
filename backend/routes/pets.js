const express = require('express');
const supabase = require('../db');
const { validatePet } = require('../validate');

const router = express.Router();

// Database row (arrival_date) -> API object (arrivalDate).
function toApi(row) {
  return {
    id: row.id,
    name: row.name,
    species: row.species,
    age: row.age,
    arrivalDate: row.arrival_date,
    status: row.status,
    notes: row.notes,
    createdAt: row.created_at,
  };
}

function serverError(res, error) {
  console.error(error);
  res.status(500).json({ message: 'Database error' });
}

function notFound(res) {
  res.status(404).json({ message: 'Pet not found' });
}

// An id must be a positive whole number. Anything else is a 404.
function isValidId(id) {
  return /^\d+$/.test(id) && Number.isSafeInteger(Number(id));
}

// GET /api/pets?species=Cat&status=Available
router.get('/', async (req, res) => {
  const { species, status } = req.query;
  let query = supabase.from('pets').select('*').order('id');
  if (species) query = query.eq('species', species);
  if (status) query = query.eq('status', status);

  const { data, error } = await query;
  if (error) return serverError(res, error);
  res.json(data.map(toApi));
});

// GET /api/pets/stats  (must stay above /:id, or "stats" is read as an id)
router.get('/stats', async (req, res) => {
  const { data, error } = await supabase.from('pets').select('status');
  if (error) return serverError(res, error);

  res.json({
    total: data.length,
    available: data.filter((pet) => pet.status === 'Available').length,
    adopted: data.filter((pet) => pet.status === 'Adopted').length,
  });
});

// GET /api/pets/:id
router.get('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return notFound(res);

  const { data, error } = await supabase
    .from('pets').select('*').eq('id', req.params.id).maybeSingle();
  if (error) return serverError(res, error);
  if (!data) return notFound(res);
  res.json(toApi(data));
});

// POST /api/pets
router.post('/', async (req, res) => {
  const { error: message, data: pet } = validatePet(req.body, false);
  if (message) return res.status(400).json({ message });

  const { data, error } = await supabase.from('pets').insert(pet).select().single();
  if (error) return serverError(res, error);
  res.status(201).json(toApi(data));
});

// PATCH /api/pets/:id  (changes only the fields that were sent)
router.patch('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return notFound(res);

  const { error: message, data: changes } = validatePet(req.body, true);
  if (message) return res.status(400).json({ message });
  if (Object.keys(changes).length === 0) {
    return res.status(400).json({ message: 'Nothing to update' });
  }

  const { data, error } = await supabase
    .from('pets').update(changes).eq('id', req.params.id).select().maybeSingle();
  if (error) return serverError(res, error);
  if (!data) return notFound(res);
  res.json(toApi(data));
});

// DELETE /api/pets/:id
router.delete('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return notFound(res);

  const { data, error } = await supabase
    .from('pets').delete().eq('id', req.params.id).select().maybeSingle();
  if (error) return serverError(res, error);
  if (!data) return notFound(res);
  res.json({ message: 'Pet deleted' });
});

module.exports = router;

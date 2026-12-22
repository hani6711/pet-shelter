# Pet Shelter

A small full-stack app for an animal shelter: a Supabase table, a Node/Express API and a React website.

## Live links

- Website: https://pet-shelter-web-navy.vercel.app
- API: https://pet-shelter-api.vercel.app/api/pets

## API

| Method and path | What it does | Success | Errors |
| --- | --- | --- | --- |
| GET /api/pets | List all. Optional `?species=` and `?status=` | 200 | 500 |
| GET /api/pets/stats | Total, available and adopted counts | 200 | 500 |
| GET /api/pets/:id | One pet | 200 | 404, 500 |
| POST /api/pets | Add a pet | 201 | 400, 500 |
| PATCH /api/pets/:id | Change only the fields sent | 200 | 400, 404, 500 |
| DELETE /api/pets/:id | Remove a pet | 200 | 404, 500 |

## Run it on your computer

1. Run `database.sql` in the Supabase SQL Editor.
2. Backend: `cd backend`, copy `.env.example` to `.env`, fill in your values, then `npm install` and `npm start`.
3. Website (second terminal): `cd frontend`, copy `.env.example` to `.env`, then `npm install` and `npm run dev`.
4. Open http://localhost:5173

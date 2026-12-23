# Library Book Manager

Student: Hiba Fatima  Roll no: 012  Option: B (Library Book Manager)

## Live links (fill in before submitting)
- App (Vercel): https://library-book-manager-lk21.vercel.app
- API (Vercel): https://library-book-manager-xi.vercel.app/api/books
- GitHub: https://github.com/hibafatim/library-book-manager-

## FIRST 10 MINUTES (do these in order)
1. Open this folder in VS Code.
2. Supabase: create project, SQL Editor, edit `supabase/schema.sql` for your topic, Run. Copy the Project URL and the SECRET key.
3. Backend:
   - `cd backend`
   - copy `.env.example` to `.env`, paste your real values
   - `npm install`
   - `npm run dev`  then open http://localhost:3000/api/health  (must show {"ok":true})
4. Frontend (second terminal):
   - `cd frontend`
   - copy `.env.example` to `.env`
   - `npm install`
   - `npm run dev`  then open http://localhost:5173

## Run it locally
See steps 3 and 4 above.

## API
| Method | Path | Description |
|---|---|---|
| GET | /api/books | list |
| GET | /api/books/:id | one |
| POST | /api/books | create |
| PATCH | /api/books/:id | update some fields |
| DELETE | /api/books/:id | delete |
# library-manager-
# library-book-manager-

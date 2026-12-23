-- Paste into Supabase: SQL Editor, then press Run (choose "Run and enable RLS").
create table books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  genre text not null,
  "publishedYear" integer not null,
  "isAvailable" boolean not null default true,
  created_at timestamptz default now()
);

insert into books (title, author, genre, "publishedYear", "isAvailable") values
  ('The Alchemist', 'Paulo Coelho', 'Fiction', 1988, true),
  ('A Brief History of Time', 'Stephen Hawking', 'Science', 1988, true),
  ('Sapiens', 'Yuval Noah Harari', 'History', 2011, false);

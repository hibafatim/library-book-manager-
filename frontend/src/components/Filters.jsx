export default function Filters({ search, onSearch, genre, genres, onGenre }) {
  return (
    <div className="filters">
      <input placeholder="Search by title" value={search} onChange={(e) => onSearch(e.target.value)} />
      <select value={genre} onChange={(e) => onGenre(e.target.value)}>
        {genres.map((g) => (
          <option key={g} value={g}>{g === "All" ? "All genres" : g}</option>
        ))}
      </select>
    </div>
  );
}

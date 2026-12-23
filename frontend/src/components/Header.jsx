export default function Header({ available }) {
  return (
    <div className="header">
      <h1>Library Book Manager</h1>
      <span className="badge">Available: {available}</span>
    </div>
  );
}

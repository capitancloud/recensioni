const filters = [
  { key: 'tutti', label: 'Tutte le recensioni' },
  { key: 'corsi', label: 'Screenshot Corsi' },
  { key: 'recensioni', label: 'Recensioni Scritte' },
];

export default function FilterBar({ active, onChange }) {
  return (
    <div className="filter-bar">
      {filters.map((f) => (
        <button
          key={f.key}
          className={`filter-btn${active === f.key ? ' active' : ''}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

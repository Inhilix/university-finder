interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search universities, cities, subjects..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {value && (
        <button className="clear-btn" onClick={() => onChange("")}>✕</button>
      )}
    </div>
  );
}

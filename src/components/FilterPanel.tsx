interface Props {
  country: string; setCountry: (v: string) => void;
  degree: string;  setDegree:  (v: string) => void;
  subject: string; setSubject: (v: string) => void;
  countries: string[];
  degrees: string[];
  subjects: string[];
  onReset: () => void;
}

export default function FilterPanel({ country, setCountry, degree, setDegree, subject, setSubject, countries, degrees, subjects, onReset }: Props) {
  const active = country || degree || subject;
  return (
    <div className="filter-panel">
      <select value={country} onChange={e => setCountry(e.target.value)}>
        <option value="">All Countries</option>
        {countries.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={degree} onChange={e => setDegree(e.target.value)}>
        <option value="">All Degrees</option>
        {degrees.map(d => <option key={d} value={d}>{d}</option>)}
      </select>
      <select value={subject} onChange={e => setSubject(e.target.value)}>
        <option value="">All Subjects</option>
        {subjects.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      {active && <button className="reset-btn" onClick={onReset}>Clear filters</button>}
    </div>
  );
}

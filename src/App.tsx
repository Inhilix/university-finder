import { useState, useMemo } from "react";
import { universities, countries, degrees, subjects } from "./data/universities";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import UniversityCard from "./components/UniversityCard";

export default function App() {
  const [search,  setSearch]  = useState("");
  const [country, setCountry] = useState("");
  const [degree,  setDegree]  = useState("");
  const [subject, setSubject] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return universities.filter(u => {
      const matchSearch  = !q || u.name.toLowerCase().includes(q) || u.city.toLowerCase().includes(q) || u.subject.toLowerCase().includes(q);
      const matchCountry = !country || u.country === country;
      const matchDegree  = !degree  || u.degree  === degree;
      const matchSubject = !subject || u.subject  === subject;
      return matchSearch && matchCountry && matchDegree && matchSubject;
    });
  }, [search, country, degree, subject]);

  function reset() { setSearch(""); setCountry(""); setDegree(""); setSubject(""); }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 University Finder</h1>
        <p>Browse universities for international students — filter by country, degree, and subject.</p>
      </header>
      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <FilterPanel country={country} setCountry={setCountry} degree={degree} setDegree={setDegree}
          subject={subject} setSubject={setSubject} countries={countries} degrees={degrees} subjects={subjects} onReset={reset} />
      </div>
      <div className="results-meta">{filtered.length} {filtered.length === 1 ? "university" : "universities"} found</div>
      {filtered.length === 0 ? (
        <div className="empty">No universities match your search. <button onClick={reset}>Clear all filters</button></div>
      ) : (
        <div className="uni-grid">{filtered.map(u => <UniversityCard key={u.id} university={u} />)}</div>
      )}
    </div>
  );
}

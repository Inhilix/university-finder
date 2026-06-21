import type { University } from "../data/universities";

interface Props { university: University }

const countryFlag: Record<string, string> = {
  UK: "🇬🇧", Canada: "🇨🇦", Australia: "🇦🇺", Germany: "🇩🇪",
  Netherlands: "🇳🇱", Ireland: "🇮🇪", "New Zealand": "🇳🇿",
  Italy: "🇮🇹", Belgium: "🇧🇪",
};

export default function UniversityCard({ university: u }: Props) {
  const flag = countryFlag[u.country] ?? "🌍";
  const tuition = u.tuition_usd < 3000
    ? `$${u.tuition_usd.toLocaleString()}/yr (low fees)`
    : `$${u.tuition_usd.toLocaleString()}/yr`;

  return (
    <div className="uni-card">
      <div className="uni-card-header">
        <div>
          <h3>{u.name}</h3>
          <p className="uni-location">{flag} {u.city}, {u.country}</p>
        </div>
        <span className="qs-badge">QS #{u.qs_ranking}</span>
      </div>
      <div className="uni-tags">
        <span className="tag tag-degree">{u.degree}</span>
        <span className="tag tag-subject">{u.subject}</span>
      </div>
      <div className="uni-stats">
        <div className="stat"><span className="stat-label">Tuition</span><span>{tuition}</span></div>
        <div className="stat"><span className="stat-label">Min IELTS</span><span>{u.min_ielts}</span></div>
        <div className="stat"><span className="stat-label">Min GPA</span><span>{u.min_gpa}</span></div>
        <div className="stat"><span className="stat-label">Deadline</span><span>{new Date(u.deadline).toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" })}</span></div>
      </div>
    </div>
  );
}

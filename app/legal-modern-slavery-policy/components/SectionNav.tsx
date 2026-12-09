const LINKS = [
  ["overview", "Overview"],
  ["commitments", "Commitments"],
  ["supply-chain", "Supply chain"],
  ["due-diligence", "Due diligence"],
  ["progress", "Training & progress"],
  ["concern", "Raise a concern"],
  ["statements", "Annual statements"],
  ["review", "Review & versions"],
];

export default function SectionNav() {
  return (
    <nav className="snav" aria-label="On this page">
      <ul className="w">
        {LINKS.map(([id, label]) => (
          <li key={id}><a href={`#${id}`}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

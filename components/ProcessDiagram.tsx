const steps = [
  ['Inventory', 'Map every flow'],
  ['Measure', 'Usage and failures'],
  ['Retire', 'Cut dormant flows'],
  ['Redesign', 'Merge into patterns'],
  ['Govern', 'Set standards'],
];

export default function ProcessDiagram() {
  const w = 132, gap = 15, x0 = 10;
  return (
    <figure className="diagram">
      <svg viewBox="0 0 760 190" role="img" aria-labelledby="pd-t pd-d">
        <title id="pd-t">Integration assessment process</title>
        <desc id="pd-d">Five stages: inventory, measure, retire, redesign, govern, leading to a prioritized plan leadership can approve.</desc>
        {steps.map(([t, s], i) => {
          const x = x0 + i * (w + gap);
          return (
            <g key={t}>
              <rect x={x} y="10" width={w} height="100" rx="10" fill="#091a43" />
              <circle cx={x + 24} cy="36" r="13" fill="#c2410c" />
              <text x={x + 24} y="41" textAnchor="middle" fontSize="14" fontWeight="700" fill="#091a43">{i + 1}</text>
              <text x={x + 14} y="72" fontSize="17" fontWeight="700" fill="#fff">{t}</text>
              <text x={x + 14} y="94" fontSize="12.5" fill="#cfd8ea">{s}</text>
              {i < steps.length - 1 && (
                <path d={`M${x + w + 3} 60 l9 0 m-4 -5 l5 5 l-5 5`} fill="none" stroke="#464752" strokeWidth="2" strokeLinecap="round" />
              )}
            </g>
          );
        })}
        <path d="M380 112 L380 134" stroke="#464752" strokeWidth="2" strokeLinecap="round" />
        <rect x="10" y="134" width="740" height="44" rx="10" fill="#fdeee6" stroke="#c2410c" />
        <text x="380" y="161" textAnchor="middle" fontSize="15" fontWeight="700" fill="#7c2d12">Output: a prioritized plan your leadership can approve</text>
      </svg>
    </figure>
  );
}

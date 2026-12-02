export default function UsageChart() {
  return (
    <figure style={{ margin: 0 }}>
      <svg
        className="chart"
        viewBox="0 0 480 250"
        role="img"
        aria-label="Annual integration platform usage fell from about 600 million tasks to about 250 million tasks"
      >
        <text x="0" y="18" fontSize="14" fontWeight="700" fill="#091a43">
          Annual platform usage (million tasks)
        </text>
        <line x1="40" y1="210" x2="440" y2="210" stroke="#c8d0d8" />
        <rect x="90" y="50" width="120" height="160" rx="6" fill="#9aa7b4" />
        <rect x="270" y="143" width="120" height="67" rx="6" fill="#c2410c" />
        <text x="150" y="42" fontSize="15" fontWeight="700" textAnchor="middle" fill="#1b2430">
          ~600
        </text>
        <text x="330" y="135" fontSize="15" fontWeight="700" textAnchor="middle" fill="#1b2430">
          ~250
        </text>
        <text x="150" y="232" fontSize="13" textAnchor="middle" fill="#5b6672">
          Before
        </text>
        <text x="330" y="232" fontSize="13" textAnchor="middle" fill="#5b6672">
          After
        </text>
      </svg>
      <figcaption className="chart-cap">
        Approximate figures from a US pharmaceutical logistics platform. Uptime stayed above 99%.
      </figcaption>
    </figure>
  );
}

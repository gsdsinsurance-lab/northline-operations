export default function Logo({ height = 38 }: { height?: number }) {
  return (
    <svg height={height} viewBox="0 0 100 90" role="img" aria-label="Northline Operations mark" style={{ display: 'block', width: 'auto' }}>
      <path d="M24 82 L24 22 L76 82 L76 30" fill="none" stroke="#091a43" strokeWidth="11" strokeLinejoin="miter" strokeMiterlimit="4" />
      <polygon points="76,6 91,34 61,34" fill="#ef7a40" />
    </svg>
  );
}

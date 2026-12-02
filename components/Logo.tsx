export default function Logo({ height = 38 }: { height?: number }) {
  return (
    <svg height={height} viewBox="0 0 629 444" role="img" aria-label="Northline Operations mark" style={{ display: 'block', width: 'auto' }}>
      <polygon points="123,7 235,7 407,224 375,344 203,154 135,400 0,444" fill="#091a43" />
      <polygon points="217,222 350,382 267,382 201,292" fill="#c2410c" />
      <polygon points="420,62 629,0 515,407 393,407 488,64" fill="#c2410c" />
    </svg>
  );
}

const rows = [
  ['Order sync', 'ERP to WMS', '38M', '0.4%', 'Redesign'],
  ['Inventory feed', 'WMS to portal', '71M', '1.2%', 'Redesign'],
  ['Carrier status', 'Carrier API to ERP', '22M', '0.1%', 'Keep'],
  ['Legacy report push', 'ERP to FTP', '4M', '9.6%', 'Retire'],
  ['Customer master', 'CRM to ERP', '3M', '0.7%', 'Keep'],
  ['Duplicate order feed', 'ERP to WMS', '27M', '2.3%', 'Retire'],
];

export default function InventoryMock() {
  return (
    <figure className="inv">
      <div className="inv-scroll">
        <table>
          <thead>
            <tr><th>Flow</th><th>Connects</th><th>Tasks / yr</th><th>Failures</th><th>Action</th></tr>
          </thead>
          <tbody>
            {rows.map(([n, c, t, f, a]) => (
              <tr key={n}>
                <td><span className="redact" aria-hidden="true" /><span className="sr">{n}</span></td>
                <td>{c}</td>
                <td>{t}</td>
                <td>{f}</td>
                <td><span className={`tag ${a.toLowerCase()}`}>{a}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>Illustrative sample data, with flow names redacted. Not a client deliverable.</figcaption>
    </figure>
  );
}

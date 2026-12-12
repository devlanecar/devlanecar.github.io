const COLORS = ['var(--blue)', 'var(--chart-teal)', 'var(--chart-amber)', 'var(--chart-violet)'];

export function ReportBars({ title, rows, max, series, unit = '', colorful = false }: {
  title: string;
  rows: { label: string; values: number[] }[];
  max: number;
  series?: string[];
  unit?: string;
  colorful?: boolean;
}) {
  return (
    <figure className="r26-report-bars">
      <figcaption>{title}</figcaption>
      {series && <ul className="r26-report-legend">{series.map((label, i) => (
        <li key={label}><span style={{ background: COLORS[i] }} aria-hidden="true" />{label}</li>
      ))}</ul>}
      <div className="r26-report-bar-list">
        {rows.map(({ label, values }, row) => (
          <div className="r26-report-bar-row" key={label}>
            <div><strong>{label}</strong><span>{values.map((value) => value + unit).join(' / ')}</span></div>
            <div className="r26-report-track" aria-hidden="true">
              {values.map((value, index) => (
                <span key={index} style={{ width: `${100 * value / max}%`, background: COLORS[colorful ? row % COLORS.length : index] }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="r26-report-axis" aria-hidden="true"><span>0{unit}</span><span>{max / 2}{unit}</span><span>{max}{unit}</span></div>
    </figure>
  );
}

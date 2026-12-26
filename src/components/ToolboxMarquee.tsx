import { TOOLBOX_ROW_1, TOOLBOX_ROW_2 } from '@/data/portfolio';

export function ToolboxMarquee() {
  const row1 = [...TOOLBOX_ROW_1, ...TOOLBOX_ROW_1];
  const row2 = [...TOOLBOX_ROW_2, ...TOOLBOX_ROW_2];

  return (
    <section className="marquee-section" aria-label="Engineering Toolbox">
      <ul className="sr-only">
        {[...TOOLBOX_ROW_1, ...TOOLBOX_ROW_2].map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>

      <div className="marquee-row" aria-hidden="true">
        <div className="marquee-track">
          {row1.map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="marquee-item"
              data-fill={item.fill ? 'true' : 'false'}
            >
              {item.name}
              <span className="marquee-sep">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="marquee-row" data-reverse="true" aria-hidden="true">
        <div className="marquee-track">
          {row2.map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="marquee-item"
              data-fill={item.fill ? 'true' : 'false'}
            >
              {item.name}
              <span className="marquee-sep">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

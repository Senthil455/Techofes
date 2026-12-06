import './ticker.css';

const words = [
  'Music',
  'Dance',
  'Drama',
  'Literary',
  'Fine arts',
  'Gaming',
  'Photography',
  'Workshops',
];

export function Ticker() {
  const line = [...words, ...words];

  return (
    <aside className="ticker" aria-label="Festival programme areas">
      <div className="ticker__track">
        {line.map((word, index) => (
          <span className="ticker__item" key={`${word}-${index}`}>
            {word}
            <span className="ticker__star" aria-hidden="true" />
          </span>
        ))}
      </div>
      <p className="ticker__screen" aria-hidden="true" />
      <span className="visually-hidden">
        Programme areas: {words.join(', ')}.
      </span>
    </aside>
  );
}

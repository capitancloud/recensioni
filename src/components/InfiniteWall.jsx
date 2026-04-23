import { useMemo } from 'react';

const COLUMN_COUNT = 6;
const SPEEDS = [32, 26, 38, 29, 34, 24]; // secondi per ciclo — velocità diverse per colonna

function chunk(arr, cols) {
  const columns = Array.from({ length: cols }, () => []);
  arr.forEach((item, i) => columns[i % cols].push(item));
  return columns;
}

function WallColumn({ images, speed, onSelect, globalIndex }) {
  // Triplica le immagini per garantire che le colonne siano sempre abbastanza alte
  const tripled = [...images, ...images, ...images];

  return (
    <div className="wall-column" style={{ '--speed': `${speed}s` }}>
      <div className="wall-column-track">
        {tripled.map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            className={`wall-card cat-${img.categoria}`}
            onClick={() => onSelect(globalIndex(img.id))}
          >
            <img src={img.src} alt={img.label} loading="lazy" />
            <div className="wall-card-overlay">
              <span className="zoom-icon">🔍</span>
              <span className="card-badge">{img.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InfiniteWall({ images, onSelect }) {
  const columns = useMemo(() => chunk(images, COLUMN_COUNT), [images]);

  // Mappa id → indice globale per il lightbox
  const indexMap = useMemo(() => {
    const map = {};
    images.forEach((img, i) => { map[img.id] = i; });
    return map;
  }, [images]);

  return (
    <div className="wall-wrapper">
      <div className="wall-fade-top" />
      <div className="wall-grid">
        {columns.map((col, ci) => (
          <WallColumn
            key={ci}
            images={col}
            speed={SPEEDS[ci]}
            onSelect={onSelect}
            globalIndex={(id) => indexMap[id]}
          />
        ))}
      </div>
      <div className="wall-fade-bottom" />
    </div>
  );
}

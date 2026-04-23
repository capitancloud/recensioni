import { useEffect, useCallback } from 'react';

export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const img = images[index];

  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onPrev();
    if (e.key === 'ArrowRight') onNext();
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [handleKey]);

  if (!img) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
        <button className="lb-close" onClick={onClose} aria-label="Chiudi">✕</button>

        {/* Frecce laterali — visibili su desktop */}
        <button className="lb-arrow lb-prev" onClick={onPrev} aria-label="Precedente">‹</button>

        <div className="lb-image-wrap">
          <img src={img.src} alt={img.label} />
        </div>

        <button className="lb-arrow lb-next" onClick={onNext} aria-label="Successiva">›</button>

        {/* Footer con badge + contatore + frecce mobile */}
        <div className="lb-footer">
          <div className="lb-arrows-mobile">
            <button className="lb-arrow lb-prev" onClick={onPrev} aria-label="Precedente">‹</button>
            <button className="lb-arrow lb-next" onClick={onNext} aria-label="Successiva">›</button>
          </div>
          <span className={`lb-badge cat-${img.categoria}`}>{img.label}</span>
          <span className="lb-counter">{index + 1} / {images.length}</span>
        </div>
      </div>
    </div>
  );
}

import { useState, useMemo } from 'react';
import Header from './components/Header';
import Bio from './components/Bio';
import FilterBar from './components/FilterBar';
import InfiniteWall from './components/InfiniteWall';
import Lightbox from './components/Lightbox';
import { allImages, getFiltered } from './data/images';

export default function App() {
  const [filter, setFilter] = useState('tutti');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const images = useMemo(() => getFiltered(filter), [filter]);

  const handleFilterChange = (f) => {
    setLightboxIndex(null);
    setFilter(f);
  };

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = () =>
    setLightboxIndex((i) => (i - 1 + images.length) % images.length);
  const nextImage = () =>
    setLightboxIndex((i) => (i + 1) % images.length);

  return (
    <div className="app">
      <Header total={allImages.length} />
      <Bio />
      <FilterBar active={filter} onChange={handleFilterChange} />
      <InfiniteWall images={images} onSelect={openLightbox} />
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </div>
  );
}

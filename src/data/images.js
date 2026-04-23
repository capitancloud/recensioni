const corsiImages = Array.from({ length: 28 }, (_, i) => ({
  id: `corso-${i + 1}`,
  src: `/images/corsi/${i + 1}.PNG`,
  categoria: 'corsi',
  label: 'Screenshot Corso',
}));

const recensioniImages = Array.from({ length: 62 }, (_, i) => ({
  id: `recensione-${i + 1}`,
  src: `/images/recensioni/${i + 1}.PNG`,
  categoria: 'recensioni',
  label: 'Recensione',
}));

export const allImages = [...corsiImages, ...recensioniImages];

export const getFiltered = (filter) => {
  if (filter === 'corsi') return corsiImages;
  if (filter === 'recensioni') return recensioniImages;
  return allImages;
};

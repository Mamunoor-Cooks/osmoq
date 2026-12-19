// 3D art from Microsoft Fluent Emoji (MIT). Licence: public/art/LICENSE.txt
const files = {
  temple: 'classical_building', city: 'cityscape', car: 'automobile', plane: 'airplane', heart: 'red_heart',
  puzzle: 'puzzle_piece', dice: 'game_die', bulb: 'light_bulb', palette: 'artist_palette',
};
export const Art = ({ file, className = '' }) => <img src={`/art/${file}.png`} alt="" width="256" height="256" draggable="false" className={className} />;
export const Icon = ({ name }) => <Art file={files[name] ?? name} className="icon" />;

// A wavy top edge, painted in the colour of the section it belongs to.
export const Wave = ({ flip }) => (
  <svg className={`wave-top ${flip ? 'flip' : ''}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C240 0 480-6 760 34s480 60 680 22v35H0z" fill="currentColor" /></svg>
);

// A prop that floats over the edge between two sections.
export const Prop = ({ name, at }) => <div className={`prop ${at}`} aria-hidden="true"><Icon name={name} /></div>;

// Each answer colour also has its own shape, so colour is never the only cue.
const marks = [
  'M12 1.500l3.200 6.900 7.500.9-5.600 5.100 1.500 7.500L12 18.200l-6.600 3.700 1.500-7.500L1.300 9.300l7.500-.9z',
  'M14 1 4 14h6l-2 9 11-14h-7z',
  'M12 1c5 7 8 10 8 14a8 8 0 0 1-16 0c0-4 3-7 8-14z',
  'M15 2a10.500 10.500 0 1 0 7 15A9 9 0 0 1 15 2z',
];
export const Mark = ({ i }) => <svg viewBox="0 0 24 24" className="mark" aria-hidden="true"><path d={marks[i]} fill="currentColor" /></svg>;

export const Logo = () => (
  <span className="logo">
    Osmo
    <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M42 42l13 13" stroke="#d93a2b" strokeWidth="12" strokeLinecap="round"/><circle cx="28" cy="28" r="20" fill="#5573cf" stroke="currentColor" strokeWidth="9"/><circle cx="22" cy="27" r="4" fill="currentColor"/><circle cx="35" cy="27" r="4" fill="currentColor"/></svg>
    <span className="sr">q</span>
  </span>
);

// 3D art from Microsoft Fluent Emoji (MIT). Licence: public/art/LICENSE.txt
const files = {
  temple: 'classical_building', city: 'cityscape', car: 'automobile', plane: 'airplane', heart: 'red_heart',
  puzzle: 'puzzle_piece', dice: 'game_die', bulb: 'light_bulb', palette: 'artist_palette',
};
export const Art = ({ file, className = '' }) => <img src={`${import.meta.env.BASE_URL}art/${file}.png`} alt="" width="256" height="256" draggable="false" className={className} />;
export const Icon = ({ name }) => <Art file={files[name] ?? name} className="icon" />;

// A wavy top edge, painted in the colour of the section it belongs to.
export const Wave = ({ flip }) => (
  <svg className={`wave-top ${flip ? 'flip' : ''}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C240 0 480-6 760 34s480 60 680 22v35H0z" fill="currentColor" /></svg>
);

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

// The dripping edge under the header.
export const Drip = () => (
  <svg className="drip" viewBox="0 0 1440 90" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><path d="M0 0H1440V24C1400 14 1395 30 1385 44C1370 62 1345 62 1330 44C1315 22 1270 14 1200 22C1110 32 1030 22 975 24C955 26 955 36 954 50a18 18 0 0 1-36 0C917 34 912 22 880 20C760 10 640 6 480 18C452 20 444 30 444 46V52a20 20 0 0 1-40 0V48C404 34 392 34 384 34C368 34 362 20 346 20C330 20 326 30 326 44V66a20 20 0 0 1-40 0V46C286 24 270 22 240 20C150 14 90 8 0 26Z" fill="currentColor"/></svg>
);

const networks = {
  Facebook: <path d="M14 8.500V6.700c0-.900.600-1.200 1.200-1.200H17V2.200h-2.700c-3 0-4.300 1.900-4.300 4.300v2H7.500V12H10v9.800h4V12h2.700l.500-3.500z" fill="currentColor" />,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5.500" fill="none" stroke="currentColor" strokeWidth="2.200" /><circle cx="12" cy="12" r="4.200" fill="none" stroke="currentColor" strokeWidth="2.200" /><circle cx="17.200" cy="6.800" r="1.400" fill="currentColor" /></>,
  YouTube: <path fillRule="evenodd" d="M5 4.800h14a3.500 3.500 0 0 1 3.500 3.500v7.400a3.500 3.500 0 0 1-3.500 3.500H5a3.500 3.500 0 0 1-3.500-3.500V8.300A3.500 3.500 0 0 1 5 4.800zM10 8.500v7l6-3.500z" fill="currentColor" />,
};
export const Social = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true">{networks[name]}</svg>;

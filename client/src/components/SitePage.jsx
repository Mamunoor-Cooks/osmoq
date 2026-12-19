import { Art, Logo, Wave } from './Icons.jsx';
import SiteHeader, { LINKS } from './SiteHeader.jsx';

export const Footer = () => (
  <footer><div className="wrap nav"><Logo /><nav aria-label="Footer">{LINKS.map(([to, label]) => <a key={to} href={`#/${to}`}>{label}</a>)}</nav><span>© {new Date().getFullYear()} Osmoq</span></div></footer>
);

// The frame shared by the public pages: header, blue title area, content and footer.
export default function SitePage({ title, intro, art, extra, children }) {
  return (
    <div className="sub page">
      <SiteHeader />
      <div className="sub-hero">
        <div className="wrap"><div><h1>{title}</h1><p>{intro}</p>{extra}</div>{typeof art === 'string' ? <Art file={art} /> : art}</div>
        <Wave />
      </div>
      <main className="wrap page-in">{children}</main>
      <Footer />
    </div>
  );
}

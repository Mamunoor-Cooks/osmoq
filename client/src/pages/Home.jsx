import CodeForm from '../components/CodeForm.jsx';
import Hero from '../components/Hero.jsx';
import { Art } from '../components/Icons.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { Footer } from '../components/SitePage.jsx';

// Short previews. Each whole card is a link to its page.
const PREVIEWS = [
  ['play', 'Play a quiz', 'Eight topics, from History to IQ. Three quick questions, no account needed.', 'Pick a topic', 'video_game'],
  ['olympiads', 'Olympiads', 'Bigger challenges set by teachers and organisations. Find one for your age.', 'See Olympiads', 'trophy'],
  ['how-it-works', 'How it works', 'Pick a topic, play, then earn XP and badges as your knowledge grows.', 'See the steps', 'puzzle_piece'],
  ['for-teachers', 'For teachers', 'Design quizzes with photos, icons and animations, then share a code.', 'Try the designer', 'teacher'],
];

export default function Home() {
  return (
    <div className="sub page home">
      <SiteHeader />
      <main>
        <Hero>
          <div className="row">
            <a className="btn paper" href="#/play">Start your first quiz</a>
            <a className="btn line" href="#/login">I&apos;m a teacher</a>
          </div>
          <CodeForm id="hero-code" />
        </Hero>
        <div className="wrap previews">
          <h2>Where do you want to go?</h2>
          <div className="preview-grid">
            {PREVIEWS.map(([to, title, text, go, art]) => <a key={to} href={`#/${to}`} className={`preview p-${to}`}><Art file={art} /><h3>{title}</h3><p>{text}</p><span className="go">{go}</span></a>)}
            <a href="#/about" className="preview p-about"><div><h3>About us</h3><p>The world has changed, and the way we learn should change with it. Osmoq turns passive studying into active play, so learning never feels like a chore.</p><span className="go">Read our story</span></div><Art file="books" /></a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

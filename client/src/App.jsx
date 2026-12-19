import { useState } from 'react';
import Hero from './components/Hero.jsx';
import QuizGame from './components/QuizGame.jsx';
import Designer from './components/Designer.jsx';
import LoginDialog from './components/LoginDialog.jsx';
import { Art, Icon, Logo, Prop, Wave } from './components/Icons.jsx';

const VALUES = [
  ['Curiosity first', 'Great learning starts with a simple “Why?” or “How?” We design every quiz to spark wonder rather than force memorization.'],
  ['Playful progress', 'Education shouldn’t feel intimidating. With XP, streaks and collectible badges, every small step forward feels rewarding.'],
  ['Real-world discovery', 'From History, General Knowledge and IQ to Travel, World Cities, Vehicles and Lifestyle, we focus on topics that connect you to the real world.'],
  ['Built to grow with you', 'Starting with learners ages 13 to 30, Osmoq is your everyday study companion today, with bigger competitive challenges and community arenas on the horizon.'],
];

const Podium = () => (
  <div className="podium" aria-hidden="true">
    <Art file="party_popper" className="p-pop" /><Art file="star" className="p-star bob" />
    <div className="p2"><Art file="sports_medal" /><b>2</b></div>
    <div className="p1"><Art file="trophy" /><b>1</b></div>
    <div className="p3"><Art file="crown" /><b>3</b></div>
  </div>
);

export default function App() {
  const [login, setLogin] = useState(false);
  return (
    <>
      <header>
        <div className="wrap nav">
          <a href="#top" aria-label="Osmoq home"><Logo /></a>
          <nav aria-label="Main"><a href="#how">How it works</a><a href="#olympiads">Olympiads</a><a href="#teachers">For teachers</a><a href="#about">About</a></nav>
          <button className="btn paper small" onClick={() => setLogin(true)}>Log in</button>
        </div>
        <svg className="drip" viewBox="0 0 1440 90" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><path d="M0 0H1440V24C1400 14 1395 30 1385 44C1370 62 1345 62 1330 44C1315 22 1270 14 1200 22C1110 32 1030 22 975 24C955 26 955 36 954 50a18 18 0 0 1-36 0C917 34 912 22 880 20C760 10 640 6 480 18C452 20 444 30 444 46V52a20 20 0 0 1-40 0V48C404 34 392 34 384 34C368 34 362 20 346 20C330 20 326 30 326 44V66a20 20 0 0 1-40 0V46C286 24 270 22 240 20C150 14 90 8 0 26Z" fill="currentColor"/></svg>
      </header>
      <main>
        <Hero />
        <QuizGame />

        <section className="band how" id="how">
          <Wave /><Prop name="pencil" at="left" /><Prop name="bus" at="right" />
          <div className="wrap">
            <h2>How Osmoq works</h2>
            <ol className="steps">
              <li><Icon name="globe" /><h3>Pick a curiosity topic</h3><p>Choose from History, Cities, Vehicles, Travel, Lifestyle, IQ or General Knowledge.</p></li>
              <li><Icon name="video_game" /><h3>Play and explore</h3><p>Jump into bite-sized quizzes or structured Olympiads designed for effortless learning.</p></li>
              <li><Icon name="sports_medal" /><h3>Earn XP and badges</h3><p>Track your streaks, level up your profile and unlock badges as your knowledge expands.</p></li>
            </ol>
          </div>
        </section>

        <section className="band teach" id="teachers">
          <Wave flip /><Prop name="palette" at="left" /><Prop name="scissors" at="right" />
          <div className="wrap">
            <div className="head"><h2>Teachers, make it yours</h2><p>Write a question, choose a background, drag stickers into place and tick the right answer. Try it here; this demo isn’t saved.</p></div>
            <Designer />
          </div>
        </section>

        <section className="band olympiad" id="olympiads">
          <Wave /><Prop name="stopwatch" at="left" /><Prop name="abacus" at="right" />
          <div className="wrap split">
            <div><h2>Ready for something bigger? Enter an Olympiad.</h2><p>Olympiads are structured challenges for students preparing for their next big competition, and for anyone who wants to test their knowledge, sharpen their thinking and level up.</p><a className="btn paper" href="#play">Warm up with a quiz</a></div>
            <Podium />
          </div>
        </section>

        <section className="band about" id="about">
          <Wave flip /><Prop name="school" at="right" />
          <div className="wrap">
            <div className="story">
              <h2>The world has changed, and the way we learn should change with it.</h2>
              <div>
                <p>Osmoq is a gamified learning and quizzing platform for anyone who loves to explore, compete and discover how the world works. From fast-paced daily quizzes to competitive Olympiads and skill challenges, we turn passive studying into active play.</p>
                <p>We believe learning should never feel like a chore. When a curious mind is fueled with the right challenges, tough subjects become exciting puzzles waiting to be solved.</p>
              </div>
            </div>
            <div className="aims">
              <div><h3>Our mission</h3><p>To turn learning into an adventure. We make knowledge active, competitive and fun, so every learner can test their knowledge, sharpen their thinking and level up with confidence.</p></div>
              <div><h3>Our vision</h3><p>A world where curiosity leads the way and learning is something people look forward to. We want Osmoq to be the arena where learners everywhere come to explore, compete and grow.</p></div>
            </div>
            <h2 className="stand">What we stand for</h2>
            <div className="values">{VALUES.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
          </div>
        </section>

        <section className="band cta">
          <Wave /><Prop name="books" at="left" /><Prop name="graduation_cap" at="right" />
          <div className="wrap"><h2>Ready to feed your curious brain?</h2><p>Join learners ages 13 to 30 turning daily curiosity into real-world knowledge.</p><a className="btn paper" href="#play">Start your first quiz. It&apos;s free</a></div>
        </section>
      </main>
      <footer>
        <div className="wrap nav"><Logo /><nav aria-label="Footer"><a href="#play">Play</a><a href="#teachers">For teachers</a><a href="#olympiads">Olympiads</a><a href="#about">About</a></nav><span>© {new Date().getFullYear()} Osmoq</span></div>
      </footer>
      <LoginDialog open={login} onClose={() => setLogin(false)} />
    </>
  );
}

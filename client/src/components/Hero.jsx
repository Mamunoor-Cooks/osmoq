import CodeForm from './CodeForm.jsx';
import { Art, Wave } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-text">
          <h1>Curiosity is your greatest superpower</h1>
          <p>Want to turn everyday questions into a memorable adventure? Play quizzes, Olympiads and discovery, all in one place.</p>
          <div className="row">
            <a className="btn paper" href="#/play">Start your first quiz</a>
            <a className="btn line" href="#/login">I&apos;m a teacher</a>
          </div>
          <CodeForm id="hero-code" />
        </div>
        <div className="cluster" aria-hidden="true">
          <Art file="cloud" className="a-cloud1" /><Art file="cloud" className="a-cloud2" />
          <Art file="rocket" className="a-rocket bob" /><Art file="globe" className="a-globe bob late" /><Art file="light_bulb" className="a-bulb bob" />
          <Art file="superhero" className="a-hero" />
          <Art file="books" className="a-books" /><Art file="trophy" className="a-trophy" /><Art file="open_book" className="a-open" />
        </div>
      </div>
      <Wave />
    </section>
  );
}

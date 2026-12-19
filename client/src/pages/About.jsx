import SitePage from '../components/SitePage.jsx';

const VALUES = [
  ['Curiosity first', 'Great learning starts with a simple “Why?” or “How?” We design every quiz to spark wonder rather than force memorization.'],
  ['Playful progress', 'Education shouldn’t feel intimidating. With XP, streaks and collectible badges, every small step forward feels rewarding.'],
  ['Real-world discovery', 'From History, General Knowledge and IQ to Travel, World Cities, Vehicles and Lifestyle, we focus on topics that connect you to the real world.'],
  ['Built to grow with you', 'Osmoq is your everyday study companion today, with bigger competitive challenges and community arenas on the horizon.'],
];

export default function About() {
  return (
    <SitePage title="About Osmoq" intro="A gamified learning and quizzing platform for curious minds." art="books">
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
    </SitePage>
  );
}

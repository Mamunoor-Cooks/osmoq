import { Icon } from '../components/Icons.jsx';
import SitePage from '../components/SitePage.jsx';

export default function HowItWorks() {
  return (
    <SitePage title="How Osmoq works" intro="Turn daily curiosity into real-world knowledge in three steps." art="rocket">
      <ol className="steps">
        <li><Icon name="globe" /><h2>Pick a curiosity topic</h2><p>Choose from History, Cities, Vehicles, Travel, Lifestyle, IQ or General Knowledge.</p></li>
        <li><Icon name="puzzle" /><h2>Play and explore</h2><p>Jump into bite-sized quizzes or structured Olympiads designed for effortless learning.</p></li>
        <li><Icon name="sports_medal" /><h2>Earn XP and badges</h2><p>Track your streaks, level up your profile and unlock badges as your knowledge expands.</p></li>
      </ol>
      <div className="host"><div><h2>Ready to feed your curious brain?</h2><p>Your first quiz is free, and you don’t need an account.</p></div><a className="btn ink" href="#/play">Start your first quiz</a></div>
    </SitePage>
  );
}

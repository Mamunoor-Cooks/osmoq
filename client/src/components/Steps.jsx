import { Icon } from './Icons.jsx';

export default function Steps() {
  return (
    <ol className="steps">
      <li><Icon name="globe" /><h3>Pick a curiosity topic</h3><p>Choose from History, Cities, Vehicles, Travel, Lifestyle, IQ or General Knowledge.</p></li>
      <li><Icon name="puzzle" /><h3>Play and explore</h3><p>Jump into bite-sized quizzes or structured Olympiads designed for effortless learning.</p></li>
      <li><Icon name="sports_medal" /><h3>Earn XP and badges</h3><p>Track your streaks, level up your profile and unlock badges as your knowledge expands.</p></li>
    </ol>
  );
}

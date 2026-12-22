import SitePage from '../components/SitePage.jsx';
import Steps from '../components/Steps.jsx';

export default function HowItWorks() {
  return (
    <SitePage title="How Osmoq works" intro="Turn daily curiosity into real-world knowledge in three steps." art="rocket">
      <Steps />
      <div className="host"><div><h2>Ready to feed your curious brain?</h2><p>Your first quiz is free, and you don’t need an account.</p></div><a className="btn ink" href="#/play">Start your first quiz</a></div>
    </SitePage>
  );
}

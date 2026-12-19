import { useState } from 'react';
import Designer from '../components/Designer.jsx';
import SitePage from '../components/SitePage.jsx';

const DEMO = {
  question: 'Which planet has the most famous rings?', answers: ['Mars', 'Saturn', 'Venus', 'Mercury'], right: 1, ground: '#8fe3da',
  items: [{ id: 1, name: 'globe', x: 14, y: 70 }, { id: 2, name: 'plane', x: 84, y: 26, anim: 'float', size: 18 }],
};

export default function ForTeachers() {
  const [slide, setSlide] = useState(DEMO);
  return (
    <SitePage title="Teachers, make it yours" intro="Write a question, then add photos, icons, text and animations, and tick the right answer. Try it here; this demo isn’t saved." art="teacher"
      extra={<div className="row"><a className="btn paper" href="#/teacher">I&apos;m a teacher</a><a className="btn line" href="#/org">We&apos;re an organisation</a></div>}>
      <Designer slide={slide} onChange={setSlide} />
    </SitePage>
  );
}

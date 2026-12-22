import { Suspense, lazy } from 'react';
import { PHASE } from './config.js';
import Phase1 from './Phase1.jsx';

const Phase2 = PHASE === 1 ? null : lazy(() => import('./Phase2.jsx'));

export default function App() {
  return Phase2 ? <Suspense><Phase2 /></Suspense> : <Phase1 />;
}

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import TechReport from './pages/TechReport';
import LeadMagnet from './pages/LeadMagnet';
import TransitionMain from './pages/TransitionMain';
import TransitionMin from './pages/TransitionMin';
import TriFold from './pages/TriFold';

const Report2026 = lazy(() => import('./report2026'));

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Suspense fallback={null}><Report2026 /></Suspense>} />
        <Route path="/2025" element={<TechReport />} />
        <Route path="/lead" element={<LeadMagnet />} />
        <Route path="/trifold" element={<TriFold />} />
        <Route path="/transitionmain" element={<TransitionMain />} />
        <Route path="/transitionmin" element={<TransitionMin />} />

      </Routes>
    </Router>
  );
}

export default App;

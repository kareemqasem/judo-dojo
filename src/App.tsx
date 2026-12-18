import { useRoute } from './lib/router';
import { Layout } from './components/Layout';
import { Library } from './pages/Library';
import { TechniqueDetail } from './pages/TechniqueDetail';
import { Terms } from './pages/Terms';
import { Study } from './pages/Study';
import { Belts } from './pages/Belts';
import { Journal } from './pages/Journal';
import { History } from './pages/History';
import { Culture } from './pages/Culture';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { BasicDetail } from './pages/BasicDetail';
import { WhitePath } from './pages/WhitePath';
import { ErrorBoundary } from './components/ErrorBoundary';

export function App() {
  const [page, a, ...rest] = useRoute();
  let view;
  switch (page) {
    case 'technique': view = <TechniqueDetail key={a} id={a ?? ''} />; break;
    case 'study': view = <Study key={location.hash} techniqueId={a === 'technique' ? rest[0] : undefined} />; break;
    case 'train': case 'journal': view = <Journal />; break;
    case 'history': view = <History />; break;
    case 'culture': view = <Culture />; break;
    case 'belts': view = <Belts />; break;
    case 'terms': view = <Terms />; break;
    case 'settings': view = <Settings />; break;
    case 'basic': view = <BasicDetail key={a} id={a ?? ''} />; break;
    case 'path': view = <WhitePath />; break;
    case 'library': view = <Library />; break;
    default: view = <Home />;
  }
  return <Layout route={page}><ErrorBoundary key={location.hash}>{view}</ErrorBoundary></Layout>;
}

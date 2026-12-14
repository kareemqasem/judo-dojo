import { useRoute } from './lib/router';
import { Layout } from './components/Layout';
import { Library } from './pages/Library';
import { TechniqueDetail } from './pages/TechniqueDetail';
import { Terms } from './pages/Terms';

export function App() {
  const [page, a] = useRoute();
  let view;
  switch (page) {
    case 'technique': view = <TechniqueDetail id={a ?? ''} />; break;
    case 'terms': view = <Terms />; break;
    default: view = <Library />;
  }
  return <Layout route={page}>{view}</Layout>;
}

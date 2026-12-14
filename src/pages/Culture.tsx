import { culture } from '../data/culture';
import { Header } from '../components/Layout';

export function Culture() {
  return (
    <>
      <Header back="history" crumb="History" title="Culture & Etiquette" sub="Judo is more than throwing" />
      <div class="page">
        {culture.map(c => (
          <div class="card"><h2>{c.title}</h2><p>{c.body}</p></div>
        ))}
        <a class="btn" href="#/study">Quiz me on culture</a>
      </div>
    </>
  );
}

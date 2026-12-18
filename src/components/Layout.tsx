import type { ComponentChildren } from 'preact';

const TABS = [
  { path: 'home', label: 'Learn', icon: '📖', match: ['home', 'library', 'technique', 'basic', 'path', 'terms', 'culture', 'settings'] },
  { path: 'study', label: 'Study', icon: '🧠', match: ['study'] },
  { path: 'train', label: 'Train', icon: '🥋', match: ['train', 'journal', 'belts'] },
  { path: 'history', label: 'History', icon: '⏳', match: ['history'] },
];

export function Header(props: { crumb?: string; title: string; sub?: ComponentChildren; back?: string }) {
  return (
    <header class="hdr">
      {props.back && <a class="back" href={'#/' + props.back} aria-label="Back">‹ Back</a>}
      {props.crumb && <div class="crumb">{props.crumb}</div>}
      <h1>{props.title}</h1>
      {props.sub && <div class="hsub">{props.sub}</div>}
    </header>
  );
}

export function Layout(props: { route: string; children: ComponentChildren }) {
  return (
    <div class="shell">
      <main>{props.children}</main>
      <nav class="tabs">
        {TABS.map(t => (
          <a href={'#/' + t.path} class={t.match.includes(props.route) ? 'on' : ''}>
            <span>{t.icon}</span>{t.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

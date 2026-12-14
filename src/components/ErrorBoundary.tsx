import { Component, type ComponentChildren } from 'preact';

export class ErrorBoundary extends Component<{ children: ComponentChildren }, { failed: boolean }> {
  state = { failed: false };
  componentDidCatch(err: unknown) { console.error(err); this.setState({ failed: true }); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div class="page" style="padding-top:40px">
        <div class="card" style="text-align:center">
          <h2>Something went wrong on this page</h2>
          <p>Your saved data might be damaged.</p>
        </div>
        <a class="btn" href="#/home" onClick={() => this.setState({ failed: false })}>Go home</a>
        <button class="btn ghost" onClick={() => {
          if (!confirm('Erase all saved progress, notes and journal on this phone?')) return;
          Object.keys(localStorage).filter(k => k.startsWith('judo:v1:')).forEach(k => localStorage.removeItem(k));
          location.hash = '#/home'; location.reload();
        }}>Reset saved data</button>
      </div>
    );
  }
}

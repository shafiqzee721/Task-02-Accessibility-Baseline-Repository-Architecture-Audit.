import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header>
        <p className="eyebrow">Public service prototype</p>
        <h1>Government Service Directory</h1>
      </header>
      <main id="main" tabIndex="-1">
        <p>This starter page will become a searchable directory of public services.</p>
        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="service-search">Search services</label>
          <input id="service-search" name="q" type="search"
            placeholder="For example, certificates or benefits" />
          <button type="submit">Search</button>
        </form>
        <p role="status" aria-live="polite">No search has been run yet.</p>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);

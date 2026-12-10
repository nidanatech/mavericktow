import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

const chapters = Array.from(document.querySelectorAll('.driver-chapter'), section => ({
  section,
  title: section.querySelector('h2').textContent,
  tips: Array.from(section.querySelectorAll('dl > [id]'), row => ({
    id: row.id,
    title: row.querySelector('dt').textContent,
    text: row.textContent.toLowerCase()
  }))
}));

function GuideReader() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('');
  const input = useRef(null);
  const words = query.trim().toLowerCase().split(/\s+/);
  const searching = Boolean(query.trim());
  const results = searching ? chapters.flatMap(({ title, tips }) =>
    tips.filter(tip => words.every(word => tip.text.includes(word)))
      .map(tip => ({ ...tip, chapter: title }))) : [];

  useEffect(() => {
    function markCurrent() {
      const boundary = Math.min(window.innerHeight * .35, 240);
      const visible = chapters.filter(({ section }) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= boundary && rect.bottom > boundary;
      });
      setActive(visible[0]?.section.id || '');
    }
    markCurrent();
    window.addEventListener('scroll', markCurrent, { passive: true });
    window.addEventListener('resize', markCurrent);
    return () => {
      window.removeEventListener('scroll', markCurrent);
      window.removeEventListener('resize', markCurrent);
    };
  }, []);

  function clearSearch() {
    setQuery('');
    input.current?.focus();
  }

  return <>
    <div className="guide-tools-panel">
      <div className="wrap">
        <div className="reader-controls">
          <h2>Driver guides</h2>
          <div className="guide-search" role="search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>
            </svg>
            <input ref={input} type="text" aria-label="Search driver guides" placeholder="Search driver guides"
              value={query} onChange={event => setQuery(event.target.value)}
              onKeyDown={event => { if (event.key === 'Escape') clearSearch(); }}/>
            {query && <button type="button" onClick={clearSearch} aria-label="Clear search">×</button>}
          </div>
        </div>

        <div role="status" className="reader-status">{searching && (results.length
          ? results.length + (results.length === 1 ? ' matching tip' : ' matching tips')
          : 'No matches. Try “battery”, “location” or “flat tire”.')}</div>
        {results.length > 0 && <ul className="guide-results">{results.map(tip =>
          <li key={tip.id}><a href={'#' + tip.id}>
            <span>{tip.title}<small>{tip.chapter}</small></span><span aria-hidden="true">→</span>
          </a></li>)}</ul>}
      </div>
    </div>
    <nav className="guide-jumps" aria-label="Driver guide sections">
      <div className="wrap guide-sections">{chapters.map(({ section, title }) =>
        <a key={section.id} href={'#' + section.id} aria-current={active === section.id ? 'location' : undefined}>{title}</a>)}</div>
    </nav>
  </>;
}

createRoot(document.getElementById('guide-reader')).render(<GuideReader/>);

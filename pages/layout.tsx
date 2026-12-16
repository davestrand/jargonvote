import React from 'react';

export default function Layout() {
  return (
    <div>
      <header style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
        <h1>Jargon Vote</h1>
        <p>Voting on the least favorite corporate jargon</p>
      </header>
      <main style={{ padding: '1rem' }}>
        {/* Pages render here */}
      </main>
    </div>
  );
}

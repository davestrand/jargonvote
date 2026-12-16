import React from 'react';

export default function ErrorPage({ error }: { error?: Error }) {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Error</h1>
      <p>{error?.message || 'Something went wrong'}</p>
      <a href="/">Back to home</a>
    </div>
  );
}

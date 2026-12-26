import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { ARTICLES, SITE_URL } from './data/articles';

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <App initialPath={url} enableAnalytics={false} />
    </React.StrictMode>
  );
}

export { ARTICLES, SITE_URL };

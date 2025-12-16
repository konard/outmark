/**
 * Outmark - React to Markdown converter
 * Main entry point
 */

export { createElement, Fragment } from './createElement';
export { render } from './renderer';
export * from './components';
export * from './types';

// Re-export for convenience
import { render as renderToMarkdown } from './renderer';
export default renderToMarkdown;

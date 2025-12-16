/**
 * Basic tests for Outmark
 * Note: This is a proof of concept test file
 */

/** @jsx createElement */

import { createElement, render } from '../src';
import {
  Heading,
  Heading1,
  h1,
  Paragraph,
  Bold,
  Italic,
  InlineCode,
  Link,
  UnorderedList,
  ListItem,
} from '../src/components';

describe('Outmark POC Tests', () => {
  describe('Headings', () => {
    test('should render Heading with level prop', async () => {
      const result = await render(<Heading level={1}>Title</Heading>);
      expect(result).toBe('# Title\n\n');
    });

    test('should render Heading1 component', async () => {
      const result = await render(<Heading1>Title</Heading1>);
      expect(result).toBe('# Title\n\n');
    });

    test('should render h1 HTML-style alias', async () => {
      const result = await render(<h1>Title</h1>);
      expect(result).toBe('# Title\n\n');
    });

    test('should render different heading levels', async () => {
      const result = await render(
        <>
          <Heading level={1}>Level 1</Heading>
          <Heading level={2}>Level 2</Heading>
          <Heading level={3}>Level 3</Heading>
        </>
      );
      expect(result).toBe('# Level 1\n\n## Level 2\n\n### Level 3\n\n');
    });
  });

  describe('Text formatting', () => {
    test('should render paragraph', async () => {
      const result = await render(<Paragraph>Hello world</Paragraph>);
      expect(result).toBe('Hello world\n\n');
    });

    test('should render bold text', async () => {
      const result = await render(<Bold>bold</Bold>);
      expect(result).toBe('**bold**');
    });

    test('should render italic text', async () => {
      const result = await render(<Italic>italic</Italic>);
      expect(result).toBe('*italic*');
    });

    test('should render inline code', async () => {
      const result = await render(<InlineCode>code</InlineCode>);
      expect(result).toBe('`code`');
    });

    test('should render nested formatting', async () => {
      const result = await render(
        <Paragraph>
          This is <Bold>bold</Bold> and <Italic>italic</Italic> text.
        </Paragraph>
      );
      expect(result).toBe('This is **bold** and *italic* text.\n\n');
    });
  });

  describe('Links', () => {
    test('should render link', async () => {
      const result = await render(<Link href="https://example.com">Example</Link>);
      expect(result).toBe('[Example](https://example.com)');
    });
  });

  describe('Lists', () => {
    test('should render unordered list', async () => {
      const result = await render(
        <UnorderedList>
          <ListItem>Item 1</ListItem>
          <ListItem>Item 2</ListItem>
          <ListItem>Item 3</ListItem>
        </UnorderedList>
      );
      expect(result).toBe('- Item 1\n- Item 2\n- Item 3\n\n');
    });
  });

  describe('Mixed styles', () => {
    test('should support multiple component styles in same document', async () => {
      const result = await render(
        <>
          <Heading level={1}>Title with prop</Heading>
          <Heading1>Title with Heading1</Heading1>
          <h1>Title with h1</h1>
        </>
      );
      expect(result).toBe('# Title with prop\n\n# Title with Heading1\n\n# Title with h1\n\n');
    });
  });
});

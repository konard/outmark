/**
 * Basic usage example for Outmark
 * Demonstrates multiple component styles working together
 */

/** @jsx createElement */
/** @jsxFrag Fragment */

import { createElement, Fragment, render } from '../src';
import {
  Heading,
  Heading1,
  Heading2,
  h3,
  Paragraph,
  Bold,
  Italic,
  InlineCode,
  Link,
  UnorderedList,
  ListItem,
  CodeBlock,
  Blockquote,
  HorizontalRule,
} from '../src/components';

async function main() {
  console.log('=== Outmark Example: Multiple Component Styles ===\n');

  // Example 1: Using explicit prop-based style
  const example1 = await render(
    <>
      <Heading level={1}>Welcome to Outmark</Heading>
      <Paragraph>
        This is a <Bold>proof of concept</Bold> for a React-based markdown generator.
      </Paragraph>
    </>
  );

  console.log('Example 1 - Explicit prop style:');
  console.log(example1);

  // Example 2: Using named heading components
  const example2 = await render(
    <>
      <Heading1>Main Title</Heading1>
      <Heading2>Subtitle</Heading2>
      <Paragraph>
        Full word components like <InlineCode>Heading1</InlineCode> and{' '}
        <InlineCode>Heading2</InlineCode> make the code more readable.
      </Paragraph>
    </>
  );

  console.log('Example 2 - Named components:');
  console.log(example2);

  // Example 3: Using HTML-style aliases
  const example3 = await render(
    <>
      <h3>HTML-Style Components</h3>
      <Paragraph>
        You can also use familiar HTML tags like <InlineCode>h3</InlineCode>,{' '}
        <InlineCode>p</InlineCode>, <InlineCode>b</InlineCode>, and <InlineCode>i</InlineCode>.
      </Paragraph>
    </>
  );

  console.log('Example 3 - HTML-style:');
  console.log(example3);

  // Example 4: Complex document
  const example4 = await render(
    <>
      <Heading1>Documentation</Heading1>

      <Heading2>Features</Heading2>
      <UnorderedList>
        <ListItem>
          <Bold>Multiple component styles</Bold> - Use <InlineCode>Heading level=1</InlineCode>,{' '}
          <InlineCode>Heading1</InlineCode>, or <InlineCode>h1</InlineCode>
        </ListItem>
        <ListItem>
          <Bold>Full English words</Bold> - Components use clear names like{' '}
          <InlineCode>Paragraph</InlineCode> instead of <InlineCode>p</InlineCode>
        </ListItem>
        <ListItem>
          <Bold>Type-safe</Bold> - Built with TypeScript for better developer experience
        </ListItem>
      </UnorderedList>

      <Heading2>Installation</Heading2>
      <CodeBlock language="bash">npm install outmark</CodeBlock>

      <Heading2>Usage</Heading2>
      <CodeBlock language="typescript">
        {`import { render, Heading, Paragraph } from 'outmark';

const markdown = await render(
  <>
    <Heading level={1}>Hello World</Heading>
    <Paragraph>This is my first markdown document!</Paragraph>
  </>
);

console.log(markdown);`}
      </CodeBlock>

      <HorizontalRule />

      <Blockquote>
        This library aims to make markdown generation as intuitive as writing React components.
      </Blockquote>

      <Paragraph>
        Learn more at <Link href="https://github.com/konard/outmark">GitHub</Link>.
      </Paragraph>
    </>
  );

  console.log('Example 4 - Complex document:');
  console.log(example4);

  // Example 5: Mixed styles in one document
  const example5 = await render(
    <>
      <Heading level={1}>Mixed Styles Example</Heading>
      <h3>This is h3 (HTML-style)</h3>
      <Heading2>This is Heading2 (named style)</Heading2>
      <Paragraph>
        All three heading styles can coexist, giving users flexibility in how they write their code.
      </Paragraph>
    </>
  );

  console.log('Example 5 - Mixed styles:');
  console.log(example5);
}

main().catch(console.error);

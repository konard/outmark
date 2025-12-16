# Outmark

A React.js library to generate markdown using JSX syntax.

## Overview

Outmark allows you to write React components that render to Markdown instead of HTML. It supports multiple component styles for flexibility and clarity.

## Features

- **Multiple Component Styles** - Use `<Heading level={1}>`, `<Heading1>`, or `<h1>` - all three work!
- **Full English Words** - Components use clear names like `Paragraph` instead of `p`
- **Type-Safe** - Built with TypeScript for better developer experience
- **React-like API** - Familiar syntax for React developers
- **No Dependencies** - Lightweight and standalone

## Installation

```bash
npm install outmark
```

## Quick Start

```typescript
import { render, Heading, Paragraph, Bold } from 'outmark';

const markdown = await render(
  <>
    <Heading level={1}>Hello World</Heading>
    <Paragraph>
      This is my <Bold>first</Bold> markdown document!
    </Paragraph>
  </>
);

console.log(markdown);
```

Output:
```markdown
# Hello World

This is my **first** markdown document!
```

## Component Styles

Outmark supports three different component styles that can all be used together:

### 1. Explicit Props (Most Clear)
```typescript
<Heading level={1}>Title</Heading>
<Heading level={2}>Subtitle</Heading>
```

### 2. Named Components (Readable)
```typescript
<Heading1>Title</Heading1>
<Heading2>Subtitle</Heading2>
```

### 3. HTML-Style (Familiar)
```typescript
<h1>Title</h1>
<h2>Subtitle</h2>
```

All three styles produce the same markdown output!

## Available Components

### Headings
- `<Heading level={1-6}>` - Generic heading with level
- `<Heading1>` through `<Heading6>` - Named heading components
- `<h1>` through `<h6>` - HTML-style aliases

### Text Formatting
- `<Paragraph>` or `<p>` - Paragraph
- `<Bold>`, `<b>`, `<strong>` - Bold text
- `<Italic>`, `<i>`, `<em>`, `<Emphasis>` - Italic text
- `<InlineCode>`, `<code>` - Inline code
- `<Strikethrough>`, `<s>`, `<del>` - Strikethrough text

### Structure
- `<LineBreak>` or `<br>` - Line break
- `<HorizontalRule>` or `<hr>` - Horizontal rule

### Lists
- `<UnorderedList>` or `<ul>` - Unordered list
- `<OrderedList>` or `<ol>` - Ordered list
- `<ListItem>` or `<li>` - List item

### Links & Images
- `<Link href="...">` or `<a href="...">` - Link
- `<Image src="..." alt="...">` or `<img src="..." alt="...">` - Image

### Code
- `<CodeBlock language="...">` or `<pre>` - Code block

### Quotes
- `<Blockquote>` or `<blockquote>` - Blockquote

## Examples

See the [examples](./examples) directory for more detailed examples.

Run the basic example:
```bash
npm run example
```

## Proof of Concept

This is a proof of concept implementation demonstrating:
- Multiple component style support (explicit props, named components, HTML-style)
- Full English word naming for clarity
- React-like JSX syntax for markdown generation
- TypeScript support

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Run example
npm run example
```

## License

MIT

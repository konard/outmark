# Case Study: Issue #1 - React Markdown Generation POC

## Issue Overview

**Title:** Make proof of concept
**Issue URL:** https://github.com/konard/outmark/issues/1
**Status:** Open
**Labels:** documentation, enhancement
**Author:** konard

## Problem Statement

The user needs a set of React components that can describe Markdown elements in different ways, allowing multiple styles to coexist. The requirements include:

1. **Multiple Component Styles:** Support both JSX-style (`<h1>`, `<h2>`) and explicit prop-based styles (`<Heading level=1>`, `<Heading level=2>`)
2. **HTML Fragment Support:** Allow regular HTML fragments to be pasted and rendered to markdown
3. **Clear Naming:** Use full English words (e.g., `Heading` instead of `h`) for clarity
4. **Library Integration:** Consider leveraging existing libraries like remark

## Research Timeline

### Initial Research (December 2025)

1. **Issue Analysis:** Reviewed issue #1 requirements and specifications
2. **Existing Solutions:** Investigated popular markdown libraries in the React ecosystem
3. **Technology Survey:** Identified relevant libraries for JSX-to-markdown conversion

## Existing Solutions Analysis

### 1. jsx-md
**Repository:** https://github.com/dbartholomae/jsx-md
**Purpose:** Generate markdown files with React-like syntax

**Key Features:**
- Custom JSX implementation that transpiles to markdown
- React-like component syntax for familiar developer experience
- TypeScript support (95.9% codebase)
- Async rendering capabilities
- Composable, reusable markdown components

**API Components:**
- `Heading` - Creates markdown headers with configurable levels
- `Text` - Renders paragraph text
- `LineBreak` - Adds line breaks
- `Fragment` - Combines multiple elements
- `render()` - Async function converting JSX to markdown strings
- `Component` - Type for creating reusable markdown components

**Relevance:** ✅ **High** - This library aligns closely with the project goals of using React components to generate markdown.

### 2. react-markdown
**Repository:** https://github.com/remarkjs/react-markdown
**NPM:** https://www.npmjs.com/package/react-markdown

**Purpose:** Markdown component for React (converts markdown TO React)

**Key Features:**
- Safe markdown rendering without dangerouslySetInnerHTML
- Uses unified/remark/rehype pipeline
- Plugin ecosystem (remark-gfm, remark-math, etc.)
- ESM only, compatible with Node.js 16+

**Processing Pipeline:**
```
markdown → remark (mdast) → remark plugins (mdast) → remark-rehype (hast) → rehype plugins (hast) → components → React elements
```

**Relevance:** ⚠️ **Low-Medium** - Works in the opposite direction (markdown to React), but provides insight into the remark ecosystem.

### 3. markdown-to-jsx
**Repository:** https://github.com/quantizor/markdown-to-jsx
**NPM:** https://www.npmjs.com/package/markdown-to-jsx

**Purpose:** Fast and versatile markdown toolchain

**Key Features:**
- Output to AST, React, React Native, SolidJS, Vue, HTML
- Component override support
- High performance

**Relevance:** ⚠️ **Low** - Also works markdown-to-JSX, not JSX-to-markdown.

### 4. MDX
**Website:** https://mdxjs.com/
**Purpose:** Markdown for the component era

**Key Features:**
- Blends markdown and JSX syntax
- Use JSX directly in markdown files
- Compile-time processing

**Relevance:** ⚠️ **Medium** - Interesting approach but focuses on authoring, not generation.

### 5. @m2d/react-markdown
**NPM:** https://www.npmjs.com/package/@m2d/react-markdown

**Purpose:** Modern SSR-compatible markdown renderer

**Key Features:**
- Full MDAST/HAST access
- Document generation (docx/pdf)
- Performance optimized

**Relevance:** ⚠️ **Low** - Renderer, not generator.

## Root Cause Analysis

### The Gap in the Ecosystem

**Finding:** Most React markdown libraries focus on **rendering markdown to React** (markdown → JSX), but the requirement is the **reverse direction** (JSX → markdown).

**Evidence:**
- react-markdown, markdown-to-jsx, MDX all parse markdown
- Only jsx-md found as a dedicated JSX-to-markdown solution
- Limited ecosystem for programmatic markdown generation

**Impact:** The project "outmark" addresses an underserved need in the React ecosystem.

## Proposed Solutions

### Option 1: Leverage jsx-md as Foundation
**Approach:** Use jsx-md as a reference/dependency and extend it

**Pros:**
- Proven concept with existing implementation
- TypeScript support
- React-like API

**Cons:**
- May have limitations
- Need to verify maintenance status
- License compatibility check needed

### Option 2: Custom Implementation Inspired by jsx-md
**Approach:** Build custom solution with similar architecture

**Pros:**
- Full control over features
- Can implement exact requirements
- Better documentation and examples

**Cons:**
- More development effort
- Need to solve already-solved problems

### Option 3: Hybrid Approach
**Approach:** Create our own API with multiple rendering backends

**Pros:**
- Support multiple component styles (`<h1>` and `<Heading level=1>`)
- Can integrate with remark ecosystem
- Flexible architecture

**Cons:**
- More complex
- Higher initial investment

## Recommended Architecture

### Core Design Principles

1. **Multiple Component Styles:** Support both HTML-like and explicit prop syntax
2. **Full Word Naming:** Use `Heading`, `Paragraph`, `Bold` instead of `h`, `p`, `b`
3. **Render to String:** Convert component trees to markdown strings
4. **TypeScript First:** Type-safe API
5. **Extensible:** Plugin/extension support for custom elements

### Proposed Component Hierarchy

```typescript
// Style 1: HTML-like (compatibility)
<h1>Title</h1>
<h2>Subtitle</h2>

// Style 2: Explicit props (clarity)
<Heading level={1}>Title</Heading>
<Heading level={2}>Subtitle</Heading>

// Style 3: Full word aliases
<Heading1>Title</Heading1>
<Heading2>Subtitle</Heading2>

// All three should output the same markdown:
// # Title
// ## Subtitle
```

### Core Components

1. **Headings:** `Heading`, `h1-h6`, `Heading1-Heading6`
2. **Text Formatting:** `Bold`, `Italic`, `Code`, `Strikethrough`
3. **Structure:** `Paragraph`, `LineBreak`, `HorizontalRule`
4. **Lists:** `List`, `OrderedList`, `UnorderedList`, `ListItem`
5. **Links & Images:** `Link`, `Image`
6. **Code:** `CodeBlock`, `InlineCode`
7. **Quotes:** `Blockquote`
8. **Tables:** `Table`, `TableRow`, `TableCell`

### Rendering API

```typescript
import { render, Heading, Paragraph } from 'outmark';

const markdown = await render(
  <>
    <Heading level={1}>My Document</Heading>
    <Paragraph>This is a paragraph.</Paragraph>
  </>
);

console.log(markdown);
// Output:
// # My Document
//
// This is a paragraph.
```

## Next Steps

1. ✅ Research completed
2. ✅ Case study documented
3. 🔄 Create proof of concept implementation
4. ⏳ Write tests
5. ⏳ Document API
6. ⏳ Update PR with findings

## References

### Research Sources

- [GitHub - remarkjs/react-markdown](https://github.com/remarkjs/react-markdown)
- [react-markdown documentation](https://remarkjs.github.io/react-markdown/)
- [GitHub - dbartholomae/jsx-md](https://github.com/dbartholomae/jsx-md)
- [markdown-to-jsx GitHub](https://github.com/quantizor/markdown-to-jsx)
- [MDX](https://mdxjs.com/)
- [Contentful: How to render and edit Markdown in React](https://www.contentful.com/blog/react-markdown/)

### Key Insights

1. **jsx-md** is the closest existing solution to requirements
2. Most libraries work markdown → React, not React → markdown
3. The remark ecosystem is mature but focused on parsing
4. There's a real gap for React-based markdown generation libraries
5. TypeScript support is standard in modern React libraries

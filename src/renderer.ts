/**
 * Core rendering engine that converts React elements to Markdown
 */

import { ReactElement, ReactNode, RenderContext } from './types';

const defaultContext: RenderContext = {
  listDepth: 0,
  inTable: false,
  tableColumnCount: 0,
};

export async function render(element: ReactNode, context: RenderContext = defaultContext): Promise<string> {
  if (element === null || element === undefined || element === false) {
    return '';
  }

  if (typeof element === 'string') {
    return element;
  }

  if (typeof element === 'number' || typeof element === 'boolean') {
    return String(element);
  }

  if (Array.isArray(element)) {
    const results = await Promise.all(element.map(child => render(child, context)));
    return results.join('');
  }

  const reactElement = element as ReactElement;

  // Handle function components
  if (typeof reactElement.type === 'function') {
    const result = reactElement.type(reactElement.props);
    return render(result, context);
  }

  // Handle built-in element types
  return renderBuiltInElement(reactElement, context);
}

async function renderBuiltInElement(element: ReactElement, context: RenderContext): Promise<string> {
  const { type, props } = element;
  const children = props?.children;

  switch (type) {
    case 'fragment':
      return renderChildren(children, context);

    // Headings - support both styles
    case 'Heading':
      return renderHeading(props.level || 1, children, context);
    case 'h1':
    case 'Heading1':
      return renderHeading(1, children, context);
    case 'h2':
    case 'Heading2':
      return renderHeading(2, children, context);
    case 'h3':
    case 'Heading3':
      return renderHeading(3, children, context);
    case 'h4':
    case 'Heading4':
      return renderHeading(4, children, context);
    case 'h5':
    case 'Heading5':
      return renderHeading(5, children, context);
    case 'h6':
    case 'Heading6':
      return renderHeading(6, children, context);

    // Text formatting
    case 'p':
    case 'Paragraph':
      return renderParagraph(children, context);
    case 'b':
    case 'strong':
    case 'Bold':
      return renderBold(children, context);
    case 'i':
    case 'em':
    case 'Italic':
    case 'Emphasis':
      return renderItalic(children, context);
    case 'code':
    case 'InlineCode':
      return renderInlineCode(children, context);
    case 's':
    case 'del':
    case 'Strikethrough':
      return renderStrikethrough(children, context);

    // Line breaks and separators
    case 'br':
    case 'LineBreak':
      return '\n';
    case 'hr':
    case 'HorizontalRule':
      return '\n---\n\n';

    // Lists
    case 'ul':
    case 'UnorderedList':
      return renderUnorderedList(children, context);
    case 'ol':
    case 'OrderedList':
      return renderOrderedList(children, context);
    case 'li':
    case 'ListItem':
      return renderListItem(children, context);

    // Links and images
    case 'a':
    case 'Link':
      return renderLink(props.href, children, context);
    case 'img':
    case 'Image':
      return renderImage(props.src, props.alt);

    // Code blocks
    case 'pre':
    case 'CodeBlock':
      return renderCodeBlock(children, props.language || '', context);

    // Blockquote
    case 'blockquote':
    case 'Blockquote':
      return renderBlockquote(children, context);

    // Tables
    case 'table':
    case 'Table':
      return renderTable(children, context);
    case 'thead':
    case 'TableHead':
      return renderTableHead(children, context);
    case 'tbody':
    case 'TableBody':
      return renderTableBody(children, context);
    case 'tr':
    case 'TableRow':
      return renderTableRow(children, context);
    case 'th':
    case 'TableHeader':
      return renderTableCell(children, context, true);
    case 'td':
    case 'TableCell':
      return renderTableCell(children, context, false);

    default:
      // For unknown elements, just render children
      return renderChildren(children, context);
  }
}

async function renderChildren(children: ReactNode, context: RenderContext): Promise<string> {
  if (!children) return '';
  return render(children, context);
}

async function renderHeading(level: number, children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  const hashes = '#'.repeat(Math.max(1, Math.min(6, level)));
  return `${hashes} ${text}\n\n`;
}

async function renderParagraph(children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  return `${text}\n\n`;
}

async function renderBold(children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  return `**${text}**`;
}

async function renderItalic(children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  return `*${text}*`;
}

async function renderInlineCode(children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  return `\`${text}\``;
}

async function renderStrikethrough(children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  return `~~${text}~~`;
}

async function renderUnorderedList(children: ReactNode, context: RenderContext): Promise<string> {
  const newContext = { ...context, listDepth: context.listDepth + 1 };
  const items = await renderChildren(children, newContext);
  return context.listDepth === 0 ? `${items}\n` : items;
}

async function renderOrderedList(children: ReactNode, context: RenderContext): Promise<string> {
  const newContext = { ...context, listDepth: context.listDepth + 1 };
  const items = await renderChildren(children, newContext);
  return context.listDepth === 0 ? `${items}\n` : items;
}

async function renderListItem(children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  const indent = '  '.repeat(Math.max(0, context.listDepth - 1));
  return `${indent}- ${text}\n`;
}

async function renderLink(href: string, children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  return `[${text}](${href})`;
}

function renderImage(src: string, alt: string = ''): string {
  return `![${alt}](${src})`;
}

async function renderCodeBlock(children: ReactNode, language: string, context: RenderContext): Promise<string> {
  const code = await renderChildren(children, context);
  return `\`\`\`${language}\n${code}\n\`\`\`\n\n`;
}

async function renderBlockquote(children: ReactNode, context: RenderContext): Promise<string> {
  const text = await renderChildren(children, context);
  const lines = text.trim().split('\n');
  const quotedLines = lines.map(line => `> ${line}`).join('\n');
  return `${quotedLines}\n\n`;
}

async function renderTable(children: ReactNode, context: RenderContext): Promise<string> {
  const newContext = { ...context, inTable: true };
  const content = await renderChildren(children, newContext);
  return `${content}\n`;
}

async function renderTableHead(children: ReactNode, context: RenderContext): Promise<string> {
  const row = await renderChildren(children, context);
  // Add separator after header row
  const separator = '| --- '.repeat(context.tableColumnCount || 1) + '|\n';
  return row + separator;
}

async function renderTableBody(children: ReactNode, context: RenderContext): Promise<string> {
  return renderChildren(children, context);
}

async function renderTableRow(children: ReactNode, context: RenderContext): Promise<string> {
  const cells = await renderChildren(children, context);
  return `${cells}\n`;
}

async function renderTableCell(children: ReactNode, context: RenderContext, isHeader: boolean): Promise<string> {
  const text = await renderChildren(children, context);
  return `| ${text} `;
}
